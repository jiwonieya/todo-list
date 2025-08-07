import { useEffect, useState } from "react";

const Theme = () => {
    const [dark, setDark] = useState(false);
    useEffect(() => {
        const saved = localStorage.getItem("theme");
        if (saved) {
            setDark(saved);
        }
    }, []);
    useEffect(() => {
        localStorage.setItem("theme", dark);
        document.body.style.backgroundColor = dark ? "black" : "white"
        document.body.style.color = dark ? "white" : "black"
        const weather = document.querySelector(".weather");
        if (weather) {
            weather.style.border = dark ? "3px solid white" : "3px solid black";
        }
        const $time = document.querySelector(".time");
        if ($time) {
            $time.style.color = dark ? "white" : "black"
        }
        const $h2 = document.querySelector("h2");
        if ($h2) {
            $h2.style.color = dark ? "white" : "black"
        }
        const $quote = document.querySelector(".quote");
        if ($quote) {
            $quote.style.color = dark ? "white" : "black"
        }
        const $todoForm = document.querySelector(".todo-form");
        if ($todoForm) {
            $todoForm.style.border = dark ? "3px solid white" : "3px solid black";
        }
        const $todo = document.querySelector(".todo");
        if ($todo) {
            $todo.style.color = dark ? "white" : "black"
        }
        const $ment = document.querySelector(".ment");
        if ($ment) {
            $ment.style.color = dark ? "white" : "black"
        }
        const $yourList = document.querySelector(".yourlist");
        if ($yourList) {
            $yourList.style.color = dark ? "white" : "black"
        }
    }, [dark]);
    return (
        <div>
            <button className="themebtn" onClick={() => { setDark(!dark) }}>
                {
                    dark ? "Basic" : "Dark"
                }
            </button>
        </div>
    );
};

export default Theme;