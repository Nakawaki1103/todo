import "./style.css";
import { init as initJanken } from "./pages/janken";
import { init as initCounter } from "./pages/counter";
import { init as initTimer } from "./pages/timer";

const currentPage = window.location.pathname;

if(currentPage.includes('janken')){
    initJanken();
}else if(currentPage.includes('counter')){
    initCounter();
}else if(currentPage.includes('timer')){
    initTimer();
}
