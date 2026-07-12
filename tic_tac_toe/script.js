const cells = document.querySelectorAll('.cell');
const result = document.querySelector('.result');
const resetBtn = document.querySelector('#resetBtn');



let currentPlayer = 'X';
let playGame = true;
let board = [
        '','','',
        '','','',
        '','','',
]


        
cells.forEach(function(cell){
cell.addEventListener('click', function(e){
        if(playGame){
        let index = e.target.getAttribute('data-index');
        if(board[index] == '')
        {
        if(currentPlayer == 'X')
        {
                e.target.style.color =  'red'
                e.target.innerText =  'X'
                
                board[index] = 'X';
                currentPlayer = 'O';

                 checkPattern();
        }
        else{
                e.target.style.color =  'blue'
                e.target.innerText =  'O'
               
                board[index] = 'O';
                currentPlayer = 'X';

                checkPattern();
        }
}
}
})

})



function checkPattern(){
        
        if(board[0] == board[1] && board[2] == board[1] && board[0] != ''){
                if(board[0] == 'X'){
                        endGame('X');
                }else{
                        endGame('O');
                }
                
        }
        else if(board[3] == board[4] && board[4] == board[5] && board[3] != ''){
                if(board[3] == 'X'){
                        endGame('X');
                }else{
                        endGame('O');
                }
                
        }
        else if(board[6] == board[7] && board[7] == board[8] && board[6] != ''){
                if(board[6] == 'X'){
                        endGame('X');
                }else{
                        endGame('O');
                }
                
        }
        else if(board[0] == board[3] && board[3] == board[6] && board[0] != ''){
                if(board[0] == 'X'){
                        endGame('X');
                }else{
                        endGame('O');
                }
                
        }
        else if(board[1] == board[4] && board[4] == board[7] && board[1] != ''){
                if(board[1] == 'X'){
                        endGame('X');
                }else{
                        endGame('O');
                }
                
        }
        else if(board[2] == board[5] && board[8] == board[5] && board[2] != ''){
                if(board[2] == 'X'){
                        endGame('X');
                }else{
                        endGame('O');
                }
                
        }
        else if(board[0] == board[4] && board[4] == board[8] && board[4] != ''){
                if(board[4] == 'X'){
                        endGame('X');
                }else{
                        endGame('O');
                }
                
        }
        else if(board[6] == board[4] && board[4] == board[2] && board[4] != ''){
                if(board[4] == 'X'){
                        endGame('X');
                }else{
                        endGame('O');
                }
                
        }else{
                 checkDraw();
        }
}
        


function checkDraw(){
       for(i=0 ; i<9 ; i++){
        if(board[i] == ''){
               return;
        }
        }  
        result.innerText = `GAME DRAW`;
}     


function endGame(char){
        playGame = false;
        result.innerHTML = `player ${char} won`;
       
}

resetBtn.addEventListener('click', function(e){
        playGame = true;
        currentPlayer = 'X'
        result.innerHTML = ``;
        board = [
        '','','',
        '','','',
        '','','',
        ];
        cells.forEach(function(cell){
                cell.innerText = '';
        })

})