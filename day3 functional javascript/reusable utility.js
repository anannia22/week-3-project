
export const getCompletedTasks = (tasks) => {
  return tasks.filter(task => task.completed);
};



// reusable utility function (validation)

export const isEmailValid = (email) => {
  return /\S+@\S+\.\S+/.test(email);
};
