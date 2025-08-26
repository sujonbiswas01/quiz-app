const MyBtn = document.querySelector(".MyBtn button");
const RuleBox = document.querySelector(".RuleBox");
const buttons = document.querySelector(".buttons .ExitButton");
const continueBtn = document.querySelector(".buttons .ContinueBotton");
const Question = document.querySelector(".Question");
const TimeCount = document.querySelector(".TimeCount .Secound");
const timeLine = document.querySelector(" .QuestionHeader .time_lines");



MyBtn.onclick = () =>{
    RuleBox.classList.add("activeInfo");

}
buttons.onclick =()=>{
    RuleBox.classList.remove("activeInfo");
}

continueBtn.onclick = ()=>{
    RuleBox.classList.remove("activeInfo");
    Question.classList.add("activeQuiz");
    showQuestions(que_count);
    starTimer(15);
    starTimerLine(0);

}

const nextBtn = document.querySelector(".nextBtn");

let que_count = 0;
let counter;
let timeValue = 15;
let counterLine;
let widthValue = 0;

nextBtn.onclick = () =>{
    if(que_count < questions.length -1){
        que_count ++
        showQuestions(que_count);
        clearInterval(counter);
        starTimer(timeValue);

        clearInterval(counterLine);
        starTimerLine(widthValue);
    }else{
        console.log("you move complete your task");
    }
}

function showQuestions(index){
    const que_text = document.querySelector('.text');
    const option_list = document.querySelector(".MyOptions");
    let que_tag = "<span>" + questions[index].numb+'.' + questions[index].question +  "</span>";
    let option_tag = ' <div class="options">'+ questions[index].options[0]  + '</div>'
                    + ' <div class="options">'+ questions[index].options[1]  + '</div>'
                    + ' <div class="options">'+ questions[index].options[2]  + '</div>'
                    + ' <div class="options">'+ questions[index].options[3]  + '</div>'
    que_text.innerHTML = que_tag;
    option_list.innerHTML = option_tag;


    const total_que = document.querySelector(".total_que");
    let total_queTag = '<pl>'+ questions[index].numb+'of 4</pl>'
    total_que.innerHTML = total_queTag;


    const option = option_list.querySelectorAll(".options");
    for(let i=0; i<option.length; i++){
        option[i].setAttribute("onclick", "optionSelected(this)");
    }
}


let tick = '<i class="fa fa-check" style="font-size:24px"></i>';
let cross = '<i class="fa fa-close" style="font-size:24px"></i>';

function optionSelected(answer){
    clearInterval(counter);
    let useranswer = answer.textContent;
    let correctAns = questions[que_count].answer;
    // var all = option_list.children.length;
    if(useranswer == correctAns){
        answer.classList.add('correct');
        console.log("answer is Correct");
        answer.insertAdjacentHTML("before", tick);
    }
    else{
        answer.classList.add("wrong");
        console.log("answer is wrong");
        answer.insertAdjacentHTML("beforend", cross);
        for(let i=0; i<all; i++){
            if(option_list.children[i].textContent==correctAns){
                option_list.children[i].setAttribute("class", "options correct");
                answer.insertAdjacentHTML("before", tick);
            }
        }
    }
// for(let i=0; i<all.length; i++){
// option_list.children[i].classList.add("disabled");
// }
}


function starTimer(time){
    counter = setInterval(timer, 1000);
    function timer(){
        TimeCount.textContent = time;
        time--
        if(time<9){
            let addZero = TimeCount.textContent;
            TimeCount.textContent = 0 + addZero;
        }
        if(time<0){
            clearInterval(counter);
            TimeCount.textContent = "00";
        }

    }
}

function starTimerLine(time){
    counterLine = setInterval(timer, 50);
    function timer(){
        time +=1;
        timeLine.computedStyleMap.width = time + "px";
        if(time > 319){
            clearInterval(counterLine)
        }
    }
}