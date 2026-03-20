/**
 * main.js — Dashboard orchestration
 */

document.addEventListener('DOMContentLoaded', () => {
  refreshDashboard();
  document.getElementById('btn-refresh').addEventListener('click', refreshDashboard);
});

async function refreshDashboard() {
  const btn = document.getElementById('btn-refresh');
  if (btn) btn.disabled = true;

  await Promise.allSettled([
    renderPlatesetterJobsDonut('chart-ps-jobs-donut'),
    renderPlatesDonut('chart-plates-donut'),
    renderProoferJobsDonut('chart-proofer-jobs-donut'),
    renderProoferMediaDonut('chart-proofer-media-donut'),
    renderDigitalPressJobsDonut('chart-dp-jobs-donut'),
    renderDigitalPressMediaDonut('chart-dp-media-donut')
  ]);

  const el = document.getElementById('last-updated');
  if (el) el.textContent = 'Last updated: ' + new Date().toLocaleTimeString();

  if (btn) btn.disabled = false;
}