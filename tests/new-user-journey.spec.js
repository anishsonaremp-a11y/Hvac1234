import { test, expect } from '@playwright/test';
import {
  COMPANY,
  FEATURED_CUSTOMER_ID,
  FEATURED_TIMELINE,
  LEADS,
  PHONE_SMS_SCRIPT,
  formatCurrency,
  getLeakageSummary,
  getMonthlyReportData,
  getOverallMetrics,
  getPipelineColumns,
} from '../src/data/demo-data.js';

test.describe('First-time visitor journey across Desert Air HVAC demo', () => {
  test('new user walks all 4 screens with reconciled data and zero console errors', async ({
    page,
  }) => {
    const consoleErrors = [];
    const pageErrors = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    const leakage = getLeakageSummary();
    const overall = getOverallMetrics();
    const columns = getPipelineColumns();
    const report = getMonthlyReportData();
    const featuredLead = LEADS.find((l) => l.id === FEATURED_CUSTOMER_ID);

    // 1. New user lands on Screen 1: Revenue Leakage Summary
    await page.goto('/#/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(`Revenue Leakage Summary — ${COMPANY.name}`);
    await expect(
      page.getByRole('heading', { name: 'Revenue Leakage Summary' })
    ).toBeVisible();
    await expect(page.getByText('Revenue leakage audit')).toBeVisible();
    await expect(page.getByText(COMPANY.sampleLabel).first()).toBeVisible();

    await expect(
      page.getByText(formatCurrency(leakage.totalRevenueAtRisk))
    ).toBeVisible();
    await expect(
      page.getByText(`${leakage.totalLeakingCount} neglected opportunities`)
    ).toBeVisible();
    await expect(page.getByText(String(overall.totalLeads)).first()).toBeVisible();

    // No horizontal page overflow on desktop
    const screen1Overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(screen1Overflow).toBe(false);

    // Interactive category filter on Screen 1
    await page.getByRole('button', { name: /Uncontacted leads/i }).first().click();
    await expect(page.getByText('Top 3 neglected opportunities')).toBeVisible();
    await page.getByRole('button', { name: /Show all/i }).click();
    await expect(page.getByText('Top 5 neglected opportunities')).toBeVisible();

    // 2. User clicks "View Pipeline" to go to Screen 2
    await page.getByRole('link', { name: /View Pipeline/i }).click();
    await expect(page).toHaveURL(/#\/pipeline$/);
    await expect(page).toHaveTitle(`Lead & Estimate Pipeline — ${COMPANY.name}`);
    await expect(
      page.getByRole('heading', { name: 'Lead and Estimate Pipeline' })
    ).toBeVisible();
    await expect(page.getByText('Managed follow-up')).toBeVisible();

    for (const col of columns) {
      await expect(
        page.getByRole('heading', { name: col.label, exact: true })
      ).toBeVisible();
    }

    // Interactive filter on Screen 2
    await page
      .getByRole('group', { name: 'Follow-up status filter' })
      .getByRole('button', { name: 'Needs follow-up' })
      .click();
    await expect(
      page.getByText(`Showing ${leakage.totalLeakingCount} of ${overall.totalLeads} leads`)
    ).toBeVisible();
    await page
      .getByRole('group', { name: 'Follow-up status filter' })
      .getByRole('button', { name: 'All leads' })
      .click();

    // 3. User clicks the featured customer card to go to Screen 3
    const featuredCard = page.getByRole('link', {
      name: new RegExp(featuredLead.customerName),
    });
    await expect(featuredCard).toBeVisible();
    await featuredCard.click();

    await expect(page).toHaveURL(/#\/timeline$/);
    await expect(page).toHaveTitle(
      `Customer Automation Timeline — ${COMPANY.name}`
    );
    await expect(
      page.getByRole('heading', { name: 'Automation Timeline for One Customer' })
    ).toBeVisible();

    // Initial state before clicking Play story
    await expect(page.getByText('No messages sent yet')).toBeVisible();
    const resetButton = page.getByRole('button', { name: /Reset/i });
    await expect(resetButton).toBeDisabled();

    // Play the scripted story and verify timeline + SMS messages appear
    await page.getByRole('button', { name: /Play story/i }).click();

    const lastStep = FEATURED_TIMELINE[FEATURED_TIMELINE.length - 1];
    const lastSms = PHONE_SMS_SCRIPT[PHONE_SMS_SCRIPT.length - 1];
    await expect(page.getByText(lastStep.title)).toBeVisible();
    await expect(page.getByText(lastSms.text)).toBeVisible();
    await expect(resetButton).toBeEnabled();

    // Reset returns to initial state
    await resetButton.click();
    await expect(page.getByText('No messages sent yet')).toBeVisible();
    await expect(resetButton).toBeDisabled();

    // Switch scenario and step manually with Next step
    await page
      .getByRole('group', { name: 'Sample customer scenarios' })
      .getByRole('button', { name: /Patricia Morales/i })
      .click();
    await page.getByRole('button', { name: /Next step/i }).click();
    await expect(page.getByText('Evening web inquiry received')).toBeVisible();

    // 4. User navigates to Screen 4: Monthly Performance Report
    await page
      .getByRole('navigation', { name: 'Primary navigation' })
      .getByRole('link', { name: 'Monthly Report' })
      .click();

    await expect(page).toHaveURL(/#\/report$/);
    await expect(page).toHaveTitle(`Monthly Performance Report — ${COMPANY.name}`);
    await expect(
      page.getByRole('heading', { name: 'Monthly Performance Report' })
    ).toBeVisible();
    await expect(page.getByText('Performance and accountability')).toBeVisible();

    await expect(
      page.getByText(`${report.kpis.wonCount} won jobs recorded`)
    ).toBeVisible();
    await expect(
      page.getByText(formatCurrency(report.kpis.revenueRecovered)).first()
    ).toBeVisible();

    // Interactive outcome drill-down on Screen 4
    await page.getByRole('button', { name: /Won jobs/i }).click();
    await expect(page.getByText(`Won jobs (${report.kpis.wonCount})`)).toBeVisible();

    // Demo-only tooltip check on Download PDF
    await page.getByRole('button', { name: /Download PDF/i }).click();
    await expect(page.getByRole('tooltip', { name: 'Demo only' })).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('mobile new user can refresh on hash routes without horizontal page overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const route of ['/#/', '/#/pipeline', '/#/timeline', '/#/report']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.getByText(COMPANY.sampleLabel).first()).toBeVisible();

      const hasPageOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasPageOverflow).toBe(false);
    }
  });
});
