chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  // OPTION 2: Selected text
  if (request.type === "GET_SELECTED_TEXT") {
    const selectedText = window.getSelection().toString();
    sendResponse({ text: selectedText });
  }

  // OPTION 1: Whole page
  if (request.type === "GET_PAGE_TEXT") {
    const article =
      document.querySelector("article") ||
      document.querySelector("main") ||
      document.body;

    const text = article.innerText;
    sendResponse({ text });
  }

});
