import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import ReportsList from '../src/components/ReportsList.vue';
import { createPinia } from 'pinia';
import { useReportsStore } from '../src/store/reportsStore';

// Mock axios API
import api from '../src/api/api';
vi.spyOn(api.reports, 'getReports').mockResolvedValue({
  data: [
    { id: 1, type: 'daily', title: '2023-06-01 日报', description: '今日收入1000元，支出200元', date: '2023-06-01' },
    { id: 2, type: 'weekly', title: '2023年第22周 周报', description: '本周收入5000元，支出1000元', date: '2023-06-05' },
  ],
  pagination: { page: 1, pageSize: 10, total: 2 },
});

describe('ReportsList Component', () => {
  let pinia;
  let store;

  beforeEach(() => {
    pinia = createPinia();
    store = useReportsStore(pinia);
  });

  it('should render the component correctly', () => {
    const wrapper = mount(ReportsList, {
      global: {
        plugins: [pinia],
      },
    });

    // Check if the component is rendered
    expect(wrapper.exists()).toBe(true);

    // Check if the title is displayed
    expect(wrapper.find('.page-title').text()).toBe('报告列表');

    // Check if the filter form is displayed
    expect(wrapper.find('.filter-form').exists()).toBe(true);

    // Check if the data table is displayed
    expect(wrapper.find('.el-table').exists()).toBe(true);

    // Check if the pagination is displayed
    expect(wrapper.find('.el-pagination').exists()).toBe(true);
  });

  it('should load reports data on mount', async () => {
    const wrapper = mount(ReportsList, {
      global: {
        plugins: [pinia],
      },
    });

    // Wait for the data to be loaded
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick(); // Wait for the promise to resolve

    // Check if the reports are loaded into the store
    expect(store.reports.length).toBe(2);
    expect(store.reports[0].type).toBe('daily');
    expect(store.reports[0].title).toBe('2023-06-01 日报');
    expect(store.reports[1].type).toBe('weekly');
    expect(store.reports[1].title).toBe('2023年第22周 周报');

    // Check if the reports are displayed in the table
    const rows = wrapper.findAll('.el-table__row');
    expect(rows.length).toBe(2);
    expect(rows[0].find('.el-table__cell:nth-child(2)').text()).toBe('日报');
    expect(rows[0].find('.el-table__cell:nth-child(3)').text()).toBe('2023-06-01 日报');
    expect(rows[1].find('.el-table__cell:nth-child(2)').text()).toBe('周报');
    expect(rows[1].find('.el-table__cell:nth-child(3)').text()).toBe('2023年第22周 周报');
  });

  it('should update filter conditions and reload data', async () => {
    const wrapper = mount(ReportsList, {
      global: {
        plugins: [pinia],
      },
    });

    // Wait for initial data to load
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    // Change the filter type to 'daily'
    const typeSelect = wrapper.find('.filter-form .el-select:nth-child(1) .el-input__inner');
    await typeSelect.trigger('click');
    const options = wrapper.findAll('.el-select-dropdown__item');
    await options[1].trigger('click'); // Select 'daily'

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
    expect(store.filters.type).toBe('daily');
    expect(store.filters.date).toBe('2023-06-01');
  });

  it('should handle pagination correctly', async () => {
    const wrapper = mount(ReportsList, {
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