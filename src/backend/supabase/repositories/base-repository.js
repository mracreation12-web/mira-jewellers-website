/**
 * MIRA JEWELLERS — BASE DATABASE REPOSITORY
 * Sprint 6.7.4 — Common query helpers and pagination mapping
 */

import { DatabaseProvider } from '../client/provider.js';
import { SupabaseBaseError } from '../utils/supabase-errors.js';

export class BaseRepository {
    /**
     * @param {string} tableName — Relational database table target name
     */
    constructor(tableName) {
        if (new.target === BaseRepository) {
            throw new TypeError('Cannot construct BaseRepository instances directly.');
        }

        this.tableName = tableName;
        this.provider = DatabaseProvider.getInstance();
    }

    /**
     * Retrieve the active client interface.
     */
    getClient() {
        return this.provider.getRawClient();
    }

    /**
     * Standardized list query with pagination, sorting, and filter helpers.
     * @param {Object} options
     * @param {number} [options.page=1]
     * @param {number} [options.limit=10]
     * @param {string} [options.sortBy='created_at']
     * @param {string} [options.sortOrder='desc']
     * @param {Object} [options.filters={}] — e.g. { category_id: 'abc' }
     * @returns {Promise<{ data: Array, total: number }>}
     */
    async list(options = {}) {
        const page = options.page || 1;
        const limit = options.limit || 10;
        const sortBy = options.sortBy || 'created_at';
        const sortOrder = options.sortOrder || 'desc';
        const filters = options.filters || {};

        const fromRow = (page - 1) * limit;
        const toRow = fromRow + limit - 1;

        try {
            let query = this.getClient()
                .from(this.tableName)
                .select('*', { count: 'exact' });

            // Apply filter matches
            Object.keys(filters).forEach(key => {
                const val = filters[key];
                if (val !== undefined && val !== null) {
                    query = query.eq(key, val);
                }
            });

            // Apply ordering & range slicing
            const { data, count, error } = await query
                .order(sortBy, { ascending: sortOrder === 'asc' })
                .range(fromRow, toRow);

            if (error) {
                this._mapAndThrowError(error);
            }

            return {
                data: data || [],
                total: count || 0
            };
        } catch (err) {
            if (err instanceof SupabaseBaseError) throw err;
            throw new SupabaseBaseError(`List query on table "${this.tableName}" failed.`, err.code || 'ERR_DATABASE');
        }
    }

    /**
     * Fetch a single row by ID.
     * @param {string} id — Target primary key uuid
     * @returns {Promise<Object|null>}
     */
    async findById(id) {
        try {
            const { data, error } = await this.getClient()
                .from(this.tableName)
                .select('*')
                .eq('id', id)
                .maybeSingle();

            if (error) {
                this._mapAndThrowError(error);
            }

            return data;
        } catch (err) {
            if (err instanceof SupabaseBaseError) throw err;
            throw new SupabaseBaseError(`FindById query on table "${this.tableName}" failed for ID "${id}".`, err.code || 'ERR_DATABASE');
        }
    }

    /**
     * Map raw Supabase engine errors into descriptive SupabaseBaseError exceptions.
     * @param {Object} error
     */
    _mapAndThrowError(error) {
        console.error(`[BaseRepository] Database error on "${this.tableName}":`, error);
        throw new SupabaseBaseError(
            error.message || `Database transaction failed on table "${this.tableName}".`,
            error.code || 'ERR_DATABASE'
        );
    }
}
export default BaseRepository;
