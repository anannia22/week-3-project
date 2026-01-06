async function loadData() {
  try {
    const result = await getDataPromise();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}

loadData();
