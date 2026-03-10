const filledpositions=["","","","","","","","",""];
currentplayer="x";
let winnerfound=false;
let remarks=document.querySelector(".remarks");
function enterdata(event)
{
    const index=event.target.getAttribute("data-cellindex");
try{
    if(filledpositions[index]!="")
    {
        throw new Error("PLEASE LOOK AND ENTER");
    }
    else
    {
        filledpositions[index]=currentplayer;
    event.target.innerText=currentplayer;

    winnercheck();
    }

}
catch(error)
{
    console.error(error);
}


}



const cells=document.querySelectorAll(".cell");
cells.forEach(cell=>cell.addEventListener("click",enterdata));
const winningmethods=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]


function changeplayer()
{
    if(currentplayer=="x")
    {
        currentplayer="0";
    }
    else
    {
        currentplayer="x";
    }
}

function winnercheck()
{ 
    for(let i=0;i<winningmethods.length;i++)
    {
        let cella=filledpositions[winningmethods[i][0]];
        let cellb=filledpositions[winningmethods[i][1]];
        let cellc=filledpositions[winningmethods[i][2]];
        if(cella==""||cellb==""||cellc=="")
        {
            continue;
        }
        else if(cella==cellb&&cellb==cellc)
        {
            winnerfound=true;
                        

            break;
        }
    }
    if(winnerfound==true)
    {
        remarks.innerText=`${currentplayer} is winner`;
        winnerfound=false;
        setTimeout(reset,1000);
    }


    else if(!filledpositions.includes(""))
    {
       remarks.innerText=`match is draw press reset to again start`;
      
     
    }
    else{
        changeplayer();
    remarks.innerText=`${currentplayer}'s turn`;
 
    }
}

function reset()
{
    winnerfound=false;
    cells.forEach(cell=>cell.innerText="");
    for(let i=0;i<9;i++)
    {
        filledpositions[i]="";
    }
    currentplayer="x";
    remarks.innerText=`${currentplayer}'s turn`;

}