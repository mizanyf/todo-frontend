import { apiClient } from './api';
import { ApiTodo, TodosApiResponse } from '@/types/api-todos';

export interface FetchTodosParams {
  limit?: number;
  skip?: number;
}

export interface CreateTodoInput {
  todo: string;
  completed: boolean;
  userId: number;
}

export const todoService = {
  // Ambil daftar todos dengan pagination
  async fetchTodos(params: FetchTodosParams = { limit: 15, skip: 0 }): Promise<TodosApiResponse> {
    const { limit = 15, skip = 0 } = params;
    return apiClient<TodosApiResponse>(`/todos?limit=${limit}&skip=${skip}`);
  },

  // Ambil detail todo berdasarkan ID
  async fetchTodoById(id: number | string): Promise<ApiTodo> {
    return apiClient<ApiTodo>(`/todos/${id}`);
  },

  // Tambah todo baru
  async createTodo(payload: CreateTodoInput): Promise<ApiTodo> {
    return apiClient<ApiTodo>('/todos/add', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // Update status completed todo
  async updateTodoStatus(id: number | string, completed: boolean): Promise<ApiTodo> {
    return apiClient<ApiTodo>(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ completed }),
    });
  },

  // Hapus todo berdasarkan ID
  async deleteTodo(id: number | string): Promise<{ id: number; isDeleted: boolean; deletedOn: string }> {
    return apiClient<{ id: number; isDeleted: boolean; deletedOn: string }>(`/todos/${id}`, {
      method: 'DELETE',
    });
  },
};
