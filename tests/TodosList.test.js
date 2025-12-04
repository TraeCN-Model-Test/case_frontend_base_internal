import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import TodosList from '../src/components/TodosList.vue';
import { createPinia } from 'pinia';
import { useTodosStore } from '../src/store/todosStore';

// Mock axios API
import api from '../src/api/api';
vi.spyOn(api.todos, 'getTodos').mockResolvedValue({
  data: [
    { id: 1, title: 'Test Todo 1', completed: false },
    { id: 2, title: 'Test Todo 2', completed: true },
  ],
  total: 2,
});

describe('TodosList Component', () => {
  let pinia;
  let store;

  beforeEach(() => {
    pinia = createPinia();
    store = useTodosStore(pinia);
  });

  it('should render the component correctly', () => {
    const wrapper = mount(TodosList, {
      global: {
        plugins: [pinia],
      },
    });

    // Check if the component is rendered
    expect(wrapper.exists()).toBe(true);

    // Check if the title is displayed
    expect(wrapper.find('.page-title').text()).toBe('TODO列表');

    // Check if the filter form is displayed
    expect(wrapper.find('.filter-form').exists()).toBe(true);

    // Check if the statistics cards are displayed
    expect(wrapper.find('.stats-card').exists()).toBe(true);

    // Check if the data table is displayed
    expect(wrapper.find('.el-table').exists()).toBe(true);

    // Check if the pagination is displayed
    expect(wrapper.find('.el-pagination').exists()).toBe(true);
  });

  it('should load todos data on mount', async () => {
    const wrapper = mount(TodosList, {
      global: {
        plugins: [pinia],
      },
    });

    // Wait for the data to be loaded
    await new Promise(resolve => setTimeout(resolve, 1000)); // Wait for 1 second to ensure data is loaded
    await wrapper.vm.$nextTick();

    // Check if the todos are loaded into the store
    expect(store.todos.length).toBe(2);
    expect(store.todos[0].title).toBe('Test Todo 1');
    expect(store.todos[1].title).toBe('Test Todo 2');

    // Check if the todos are displayed in the table
    const rows = wrapper.findAll('.el-table__row');
    expect(rows.length).toBe(2);
    expect(rows[0].find('.el-table__cell:nth-child(2)').text()).toBe('Test Todo 1');
    expect(rows[1].find('.el-table__cell:nth-child(2)').text()).toBe('Test Todo 2');
  });

  it('should update filter conditions and reload data', async () => {
    const wrapper = mount(TodosList, {
      global: {
        plugins: [pinia],
      },
    });

    // Wait for initial data to load
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Change the filter status to 'completed'
    const statusSelect = wrapper.find('.filter-form .el-select:nth-child(1) .el-input__inner');
    await statusSelect.trigger('click');
    const options = wrapper.findAll('.el-select-dropdown__item');
    await options[2].trigger('click'); // Select 'completed'

    // Change the filter title to 'Test Todo 2'
    const titleInput = wrapper.find('.filter-form .el-input:nth-child(2) .el-input__inner');
    await titleInput.setValue('Test Todo 2');

    // Click the search button
    const searchButton = wrapper.find('.filter-form .el-button--primary');
    await searchButton.trigger('click');

    // Wait for the data to be reloaded
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Check if the filter conditions are updated in the store
    expect(store.filters.status).toBe('completed');
    expect(store.filters.title).toBe('Test Todo 2');
  });

  it('should handle pagination correctly', async () => {
    const wrapper = mount(TodosList, {
      global: {
        plugins: [pinia],
      },
    });

    // Wait for initial data to load
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Change to page 2
    const pagination = wrapper.find('.el-pagination');
    const pageButtons = pagination.findAll('.el-pager__item');
    if (pageButtons.length >= 2) {
      await pageButtons[1].trigger('click');

      // Wait for the data to be reloaded
      await wrapper.vm.$nextTick();
      await wrapper.vm.$nextTick();

      // Check if the page is updated in the store
      expect(store.pagination.page).toBe(2);
    }
  });
});