const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  if (typeof title !== 'string') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const cleanTitle = title.trim();
  if (cleanTitle.length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (cleanTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }

  if (due !== null) {
    if (typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }
    const [year, month, day] = due.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }
  }

  let maxId = 0;
  for (const task of list) {
    const num = Number(task.id.slice(1));
    if (num > maxId) {
      maxId = num;
    }
  }

  const newTask = {
    id: `T${maxId + 1}`,
    title: cleanTitle,
    due,
    done: false,
  };
  return [...list, newTask];
}
module.exports = { tasks, markDone, addTask };
