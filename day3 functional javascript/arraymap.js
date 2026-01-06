const tasks = [
  { id: 1, title: "Learn React", completed: true },
  { id: 2, title: "Practice JS", completed: false },
  { id: 3, title: "Build Project", completed: true }
];


const completedTasks = tasks.filter(task => task.completed);


const taskTitles = completedTasks.map(task => task.title);

console.log(taskTitles);
