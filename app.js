console.log("Hello world, this is Back to School 2");

const viz = document.getElementById("tableauViz");
let workbook;
let vizActiveSheet;
let dashboard;
let listSheets;

const onwButton = document.getElementById("onw");
const clearButton = document.getElementById("clear");
const undoButton = document.getElementById("undo");

// This finction will log information about the workbook
function logWorkbookInformation() {
  // this will find the name of the workbook
  workbook = viz.workbook;
  console.log(workbook.name);
  //   this will return a list of published sheets
  let sheets = workbook.publishedSheetsInfo;
  sheets.forEach((element) => {
    index = element.index;
    console.log(`The sheet with index ${index} is ${element.name}`);
  });

  //   find the active sheet
  vizActiveSheet = workbook.activeSheet;
  console.log(`The active sheet is ${vizActiveSheet.name}`);

  listSheets = vizActiveSheet.worksheets;
  listSheets.forEach((element) => {
    index = element.index;
    console.log(`the worksheet with index ${index} is ${element.name}`);
  });
}

viz.addEventListener("firstinteractive", logWorkbookInformation);

function onwFunction() {
  listSheets.forEach((element) => {
    element.applyFilterAsync("State", ["Washington", "Oregon"], "replace");
  });
  //   console.log(onwButton.value);
}
onwButton.addEventListener("click", onwFunction);

function clearFunction() {
  listSheets.forEach((element) => {
    element.clearFilterAsync("State");
  });
  //   console.log(clearButton.value);
}
clearButton.addEventListener("click", clearFunction);

function undoFunction() {
  viz.undoAsync();
}
//   console.log(undoButton.value);
undoButton.addEventListener("click", undoFunction);
