const chatbox = document.getElementById("chatbox");
const userInput = document.getElementById("userInput");

// Handle Enter Key
userInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {
    let input = userInput.value.trim();
    if (input === "") return;

    // Add User Message
    addMessage(input, 'user');
    userInput.value = "";

    // Process Bot Response
    setTimeout(() => {
        let response = "";
        let image = "";
        let lowerInput = input.toLowerCase();

        /* PRESIDENT LIST */
        if (lowerInput.includes("first president") || lowerInput.includes("rajendra prasad")) {
            response = "Dr. Rajendra Prasad was the first President of India (1950–1962). Background: Freedom fighter and lawyer. Education: MA and Doctorate in Law from Calcutta University. Family: Married to Rajvanshi Devi. He played a major role in the Indian independence movement.";
            image = "https://upload.wikimedia.org/wikipedia/commons/d/dd/Rajendra_Prasad_%28Indian_President%29%2C_signed_image_for_Walter_Nash_%28NZ_Prime_Minister%29%2C_1958_%2816017609534%29.jpg";
        } else if (lowerInput.includes("sarvepalli radhakrishnan") || lowerInput.includes("s. radhakrishnan")) {
            response = "Dr. Sarvepalli Radhakrishnan was the 2nd President of India (1962–1967). Background: Philosopher and teacher. Education: MA in Philosophy from Madras Christian College. Family: Married to Sivakamu Amma and had 5 daughters and 1 son.";
            image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHJ3T0wJVHJb8zVBVErEhs9JIaefnx94MPEQ&s";
        } else if (lowerInput.includes("zakir hussain")) {
            response = "Dr. Zakir Hussain was the 3rd President of India (1967–1969). Background: Educationist and co-founder of Jamia Millia Islamia. Education: PhD from the University of Berlin. Family: Married to Shahjahan Begum.";
            image = "https://upload.wikimedia.org/wikipedia/commons/a/af/President_Zakir_Husain_1998_stamp_of_India_%28cropped%29.jpg";
        } else if (lowerInput.includes("vv giri") || lowerInput.includes("varahagiri venkata giri")) {
            response = "V. V. Giri was the 4th President of India (1969–1974). Background: Trade unionist and freedom fighter. Education: Law degree from University College Dublin, Ireland. Family: Married to Saraswati Bai.";
            image = "https://upload.wikimedia.org/wikipedia/commons/7/70/President_V._V._Giri.jpg";
        } else if (lowerInput.includes("fakhruddin ali ahmed")) {
            response = "Fakhruddin Ali Ahmed was the 5th President of India (1974–1977). Background: Politician and lawyer. Education: St. Catharine's College, Cambridge. Family: Married to Abida Ahmed.";
            image = "https://upload.wikimedia.org/wikipedia/commons/3/32/President_Fakhruddin_Ali_Ahmed.jpg";
        } else if (lowerInput.includes("neelam sanjiva reddy")) {
            response = "Neelam Sanjiva Reddy was the 6th President of India (1977–1982). Background: Freedom fighter and politician. Education: Studied at Anantapur Arts College. Family: Married to Nagaratnamma.";
            image = "https://upload.wikimedia.org/wikipedia/commons/b/b6/Neelam_Sanjiva_Reddy.jpg";
        } else if (lowerInput.includes("gyani zail singh")) {
            response = "Gyani Zail Singh was the 7th President of India (1982–1987). Background: Freedom fighter and politician. Education: Religious education in Sikh scriptures. Family: Married to Pradhan Kaur.";
            image = "https://upload.wikimedia.org/wikipedia/commons/1/1c/President_Giani_Zail_Singh_%28cropped%29.jpg";
        } else if (lowerInput.includes("ramaswamy venkataraman") || lowerInput.includes("r. venkataraman")) {
            response = "R. Venkataraman was the 8th President of India (1987–1992). Background: Lawyer and freedom fighter. Education: Law degree from Madras Law College. Family: Married to Janaki Venkataraman.";
            image = "https://upload.wikimedia.org/wikipedia/commons/b/b2/Ramaswamy_Venkataraman_%282012_stamp_of_India%29_%28cropped%29.jpg";
        } else if (lowerInput.includes("shankar dayal sharma")) {
            response = "Dr. Shankar Dayal Sharma was the 9th President of India (1992–1997). Background: Lawyer, scholar and politician. Education: Degrees from Cambridge University and Harvard Law School. Family: Married to Vimala Sharma.";
            image = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Shri_Shankar_Dayal_Sharma.jpg/250px-Shri_Shankar_Dayal_Sharma.jpg";
        } else if (lowerInput.includes("kr narayanan") || lowerInput.includes("k r narayanan")) {
            response = "K. R. Narayanan was the 10th President of India (1997–2002). Background: Diplomat and academic. Education: London School of Economics. Family: Married to Usha Narayanan.";
            image = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/The_official_portrait_of_Shri_Kocheril_Raman_Narayanan%2C_10th_President_of_the_Republic_of_India.png/250px-The_official_portrait_of_Shri_Kocheril_Raman_Narayanan%2C_10th_President_of_the_Republic_of_India.png";
        } else if (lowerInput.includes("apj abdul kalam") || lowerInput.includes("abdul kalam") || lowerInput.includes("missile man")) {
            response = "Dr. A. P. J. Abdul Kalam was the 11th President of India (2002–2007). Background: Aerospace scientist and 'Missile Man of India'. Education: Aerospace Engineering from Madras Institute of Technology. Family: Born in Rameswaram to Jainulabdeen and Ashiamma.";
            image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUEfa-3tnQSXgKL7yYRfuPz8268_Y0Q1tJjw&s";
        } else if (lowerInput.includes("pratibha patil")) {
            response = "Pratibha Patil was the 12th President of India (2007–2012) and the first woman President. Background: Lawyer and politician. Education: MA and Law degree from Government Law College Mumbai. Family: Married to Devisingh Shekhawat.";
            image = "https://upload.wikimedia.org/wikipedia/commons/6/61/The_President_of_India%2C_Smt._Pratibha_Patil.jpg";
        } else if (lowerInput.includes("pranab mukherjee")) {
            response = "Pranab Mukherjee was the 13th President of India (2012–2017). Background: Veteran politician and economist. Education: MA in Political Science and History, and Law degree from University of Calcutta. Family: Married to Suvra Mukherjee.";
            image = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Pranab_Mukherjee_Portrait_%28cropped%29.jpg/960px-Pranab_Mukherjee_Portrait_%28cropped%29.jpg";
        } else if (lowerInput.includes("ram nath kovind")) {
            response = "Ram Nath Kovind was the 14th President of India (2017–2022). Background: Lawyer and politician. Education: Law degree from Kanpur University. Family: Married to Savita Kovind.";
            image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlhdgGG4838Szru0SXvBGDcxnfDzbF7-BInQ&s";
        } else if (lowerInput.includes("draupadi murmu") || lowerInput.includes("current president")) {
            response = "Droupadi Murmu is the 15th and current President of India (2022–Present). Background: Former governor and tribal leader from Odisha. Education: Bachelor's degree from Rama Devi Women's College. Family: Married to Shyam Charan Murmu.";
            image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZunV7C_X5XbaItlJwgxzm38qrZ-jUcu5Lkw&s";
        } else if (lowerInput.includes("hi") || lowerInput.includes("hello") || lowerInput.includes("hey")) {
            response = "Hello! I am the President of India Chatbot. You can ask me about any President of India from Dr. Rajendra Prasad to Droupadi Murmu.";
        } else {
            response = "I'm sorry, I couldn't find information regarding that specific query. Please try asking about a specific President like 'Abdul Kalam', 'Rajendra Prasad', or 'Pranab Mukherjee'.";
        }

        addMessage(response, 'bot', image);
    }, 500);
}

function addMessage(text, type, image = "") {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${type}`;
    
    let content = `<div class="message-content">${text}`;
    if (image) {
        content += `<br><img src="${image}" class="president-img">`;
    }
    content += `</div>`;
    
    messageDiv.innerHTML = content;
    chatbox.appendChild(messageDiv);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function setQuestion(question) {
    userInput.value = question;
    userInput.focus();
}

function clearChat() {
    chatbox.innerHTML = `
        <div class="message bot">
            <div class="message-content">
                Chat history cleared. How can I help you?
            </div>
        </div>
    `;
}