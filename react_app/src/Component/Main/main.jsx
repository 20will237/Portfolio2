

import React, { useState, useContext } from "react";
import './main.css'
import { assets } from '../../assets/assets';
import { Context } from "../../context/context";

const Main = () => {
    const [prompt, setPrompt] = useState("");
    const { askGemini, response } = useContext(Context);

    const handleSend = () => {
        if (prompt.trim()) {
            askGemini(prompt); // Triggers API call
            setPrompt(""); // Clear input
        }
    };

    return (
        <div className="main">
            <div className="nav">
                <p>Gemini</p>
                <img src={assets.user_icon} alt="" />
            </div>
            <div className="main-container">
                <div className="greet">
                    <p><span>Hello, Dev.</span></p>
                    <p>How can I help you today?</p>
                </div>
                <div className="cards">
                    {/* You can later make these clickable to autofill prompt */}
                    <div className="card"><p>Suggest beautiful places to see on an upcoming road trip</p><img src={assets.compass_icon} alt="" /></div>
                    <div className="card"><p>Briefly summarize this concept: urban planning</p><img src={assets.bulb_icon} alt="" /></div>
                    <div className="card"><p>Brainstorm team bonding activities for our work retreat</p><img src={assets.message_icon} alt="" /></div>
                    <div className="card"><p>Improve the readability of the following code</p><img src={assets.code_icon} alt="" /></div>
                </div>
                <div className="main-bottom">
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Enter a prompt here"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        />
                        <div>
                            <img src={assets.gallery_icon} alt="" />
                            <img src={assets.mic_icon} alt="" />
                            <img src={assets.send_icon} alt="" onClick={handleSend} style={{ cursor: 'pointer' }} />
                        </div>
                    </div>
                    <p className="bottom-info">{response || "Try asking something!"}</p>
                </div>
            </div>
        </div>
    )
}

export default Main;

