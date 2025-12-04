import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import TransactionsList from '../src/components/TransactionsList.vue';
import { createPinia } from 'pinia';
import { useTransactionsStore } from '../src/store/transactionsStore';

// Mock axios API
import api from '../src/api/api';
vi.spyOn(api.transactions, 'getTransactions').mockResolvedValue({
  data: [
    { id: 1, type: 'income', amount: 1000, description: '工资', date: '2023-06-01' },
    { id: 2, type: 'expense', amount: 200, description: '午餐', date: '2023-06-01' },
  ],
  pagination: { page: 1, pageSize: 10, total: 2 },
});

describe('TransactionsList Component', () => {
  let pinia;
  let store;

  beforeEach(() => {
    pinia = createPinia();
    store = useTransactionsStore(pinia);
  });

  it('should render the component correctly', () => {
    const wrapper = mount(TransactionsList, {
      global: {
        plugins: [pinia],
      },
    });

    // Check if the component is rendered
    expect(wrapper.exists()).toBe(true);

    // Check if the title is displayed
    expect(wrapper.find('.page-title').text()).toBe('交易记录');

    // Check if the filter form is displayed
    expect(wrapper.find('.filter-form').exists()).toBe(true);

    // Check if the statistics cards are displayed
    expect(wrapper.find('.stats-card').exists()).toBe(true);

    // Check if the data table is displayed
    expect(wrapper.find('.el-table').exists()).toBe(true);

    // Check if the pagination is displayed
    expect(wrapper.find('.el-pagination').exists()).toBe(true);
  });

  it('should load transactions data on mount', async () => {
    const wrapper = mount(TransactionsList, {
      global: {
        plugins: [pinia],
      },
    });

    // Wait for the data to be loaded
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick(); // Wait for the promise to resolve

    // Check if the transactions are loaded into the store
    expect(store.transactions.length).toBe(2);
    expect(store.transactions[0].type).toBe('income');
    expect(store.transactions[0].amount).toBe(1000);
    expect(store.transactions[1].type).toBe('expense');
    expect(store.transactions[1].amount).toBe(200);

    // Check if the transactions are displayed in the table
    const rows = wrapper.findAll('.el-table__row');
    expect(rows.length).toBe(2);
    expect(rows[0].find('.el-table__cell:nth-child(2)').text()).toBe('收入');
    expect(rows[0].find('.el-table__cell:nth-child(3)').text()).toBe('1000');
    expect(rows[1].find('.el-table__cell:nth-child(2)').text()).toBe('支出');
    expect(rows[1].find('.el-table__cell:nth-child(3)').text()).toBe('200');
  });

  it('should update filter conditions and reload data', async () => {
    const wrapper = mount(TransactionsList, {
      global: {
        plugins: [pinia],
      },
    });

    // Wait for initial data to load
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Change the filter type to 'income'
    const typeSelect = wrapper.find('.filter-form .el-select:nth-child(1) .el-input__inner');
    await typeSelect.trigger('click');
    const options = wrapper.findAll('.el-select-dropdown__item');
    await options[1].trigger('click'); // Select 'income'

    // Change the filter date to '2023-06-01'
    const dateInput = wrapper.find('.filter-form .el-date-editor:nth-child(2) .el-input__inner');
    await dateInput.setValue('2023-06-01');

    // Click the search button
    const searchButton = wrapper.find('.filter-form .el-button--primary');
    await searchButton.trigger('click');

    // Wait for the data to be reloaded
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Check if the filter conditions are updated in the store
    expect(store.filters.type).toBe('income');
    expect(store.filters.date).toBe('2023-06-01');
  });

  it('should handle pagination correctly', async () => {
    const wrapper = mount(TransactionsList, {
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