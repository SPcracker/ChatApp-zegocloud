# ZEGOCLOUD Real-Time Chat App 💬

![Real-Time Chat App](./src/assets/app.png)

**Live chat made easy!** This is a simple, yet powerful, real-time chat application built using **ReactJS** and the **ZEGOCLOUD ZIM SDK**. It lets two predefined users, **Shubham** and **Rahul**, communicate with each other instantly. The app is a great starting point for anyone who wants to learn how to integrate ZEGOCLOUD's chat services into their web projects.

---

## 🚀 Getting Started

Follow these simple steps to get the app up and running on your local machine.

### Prerequisites

You need **Node.js** and **npm** installed on your system.
* **Node.js**: [https://nodejs.org/](https://nodejs.org/)
* **npm**: Comes with Node.js.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [Your-GitHub-Repo-URL]
    cd [Your-GitHub-Repo-Name]
    ```

2.  **Install the dependencies:**
    ```bash
    npm install
    ```

3.  **Configure ZEGOCLOUD Keys:**
    You'll need your own `AppID` and `Token` to make the app work. Follow the steps in the next section to get them. Once you have them, open the `App.js` file and replace the placeholder values.
    ```javascript
    const appID = 123456; // Replace with your actual App ID
    const tokenA = "create your own token"; // Replace with Shubham's token
    const tokenB = "create your own token"; // Replace with Rahul's token
    ```

4.  **Run the app:**
    ```bash
    npm start
    ```
    The application will open in your default browser at `http://localhost:3000`.

---

## 🔑 ZEGOCLOUD `AppID` and `Token` Generation

To get your unique `AppID` and `Token`, you'll need to create a project on the ZEGOCLOUD Admin Console.

1.  **Go to the ZEGOCLOUD Admin Console:**
    Open the ZEGOCLOUD Console website and log in or sign up.
    [https://console.zegocloud.com/](https://console.zegocloud.com/)

2.  **Create a new project:**
    -   Click on **Create Project**.
    -   Choose the **Voice, Video, & Live Chat** solution.
    -   Name your project (e.g., "My Chat App").
    -   Select **ZIM SDK (Chat)**.
    -   Click **Start Your Free Trial**.

3.  **Get your AppID:**
    -   Once the project is created, you'll see a pop-up window. Your **`AppID`** will be displayed here. Copy and paste this ID into your `App.js` file.

4.  **Generate your Tokens:**
    -   To generate a login token, you need the **Server Secret** of your project. In the console, go to **My Projects** and find your new project. Click on **Project Management**.
    -   On the Project Management page, go to **Basic Configuration** and find the **Server Secret** key. Click the "View" button to see it and copy it.
    -   You need to generate a unique token for each user (in this case, "shubham" and "rahul"). You can use the **online token generator** provided by ZEGOCLOUD.
    -   Go to the [ZIM online token generator](https://www.zegocloud.com/tool/token).
    -   Enter your **`AppID`** and **Server Secret**.
    -   For `userID`, enter **"shubham"** and generate the token. Copy this token and paste it as `tokenA` in your code.
    -   Repeat the process, but this time enter **"rahul"** as the `userID`. Copy this new token and paste it as `tokenB`.

---

## 📺 Video Tutorial (Optional)

![A person watching a video on a computer](./src/assets/thumbnail.jpg)

For a step-by-step guide on how to set up this project and use ZEGOCLOUD services, check out this video tutorial:

**[[Watch Tutorial](https://youtu.be/4t2W8cW8vPA?si=0tIv6mAoh2gZjisN)]**

---

## 🛠️ Built With

* **ReactJS** - The web framework used.
* **ZEGOCLOUD ZIM SDK** - The core SDK for real-time chat functionality.
* **Tailwind CSS** - For styling the UI.