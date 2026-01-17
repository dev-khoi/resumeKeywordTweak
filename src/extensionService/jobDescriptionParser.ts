// ~Not used
// export default function jobDescriptionParser() {
//   chrome.runtime.onInstalled.addListener(() => {
//     chrome.action.setBadgeText({
//       text: "OFF",
//     });
//   });
// }

// return body of the html
export async function getCurrentPageHTML(): Promise<string> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab.id) {
    throw new Error("No active tab found");
  }

  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => document.body.outerHTML,
  });
  console.log(results);
  return results[0]?.result || "";
}
