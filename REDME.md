# WhatsApp Web Auto Sender

![WhatsApp Auto Sender Panel](preview.png)

A professional Tampermonkey userscript to automate message sending on WhatsApp Web. Now featuring a **Live Message Counter** to track your progress in real-time.

## 🚀 Key Features
- **Live Counter**: Track exactly how many messages you have sent in total.
- **Session Tracking**: Monitor current progress (e.g., "Sent 40/1000").
- **Customizable**: Set your own message, frequency, and delay interval.
- **Smart Control**: Easily start, stop, or reset your progress.
- **Direct Messaging**: Optional number input to open any chat instantly.

## 📥 Installation

1. **Install Tampermonkey**: If you haven't already, install the extension for your browser ([Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) / [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpjmfejlbjlebaiaibpkkopmpe) / [Firefox](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)).
2. **Download Script**: Download the `whatsapp-auto-sender.user.js` file from this repository.
3. **Install**: Open the Tampermonkey dashboard, go to the **Utilities** tab, import the file, and click **Install**.
4. **Activate**: Refresh [WhatsApp Web](https://web.whatsapp.com).

## 💡 How to Use

### Using the Counter
- **Messages Sent**: The large number at the top shows your lifetime total (saved in your browser).
- **Reset**: Click the **Reset** button to clear the counter and start counting from 0 again.
- **Progress**: While running, the status text will show your current batch progress (e.g., `Sent 5/100`).

### Running Automation
1. Enter a phone number (optional) and click **Open chat**.
2. Type your desired **Message**.
3. Set the **Count** (how many to send) and **Gap** (delay in seconds).
4. Click **Start**.
5. The counter will update automatically after each successful message send.

## ⚠️ Important Notes
- **Keep the tab active**: Browser performance throttling may pause the script if the tab is hidden or minimized.
- **Safety**: Always maintain at least a **2-second delay** to avoid being flagged by WhatsApp’s anti-spam systems.
- **Persistency**: The total counter data is saved in your browser's local storage, so your count remains even after refreshing the page.

## 🔧 Troubleshooting

**Counter isn't updating?**
- Ensure you have clicked the **Start** button.
- Make sure the chat window is actually open and the message input box is visible.
- If the interface looks broken, simply refresh the page.

**Script not working after an update?**
- Delete the old version in the Tampermonkey dashboard and re-import the latest `.user.js` file.

## 📜 License
MIT License - Use responsibly at your own risk.

---

[![GitHub Stars](https://img.shields.io/github/stars/your-username/whatsapp-auto-sender?style=social)](https://github.com/your-username/whatsapp-auto-sender)  
*If this tool helps you, please consider starring the repository!*