import { Pawn } from './pieces/pawn.js';
import { Rook } from './pieces/rook.js';

const chessBoardDOM = document.getElementById('chess-board');

class ChessBoard {
    constructor() {
        this.board = this.createBoard();
    }

    createBoard() {
        const board = [];
        for (let r = 0; r < 8; r++) {
            const row = [];
            for (let c = 0; c < 8; c++) {
                row.push(null);
            }
            board.push(row);
        }

        return board;
    }

    drawChessBoard() {
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const isBlack = (r + c) % 2 === 1;
                const square = document.createElement('div');
                square.className = `w-16 h-16 relative ${isBlack ? 'bg-[#769656]' : 'bg-[#eeeed2]'}`;

                square.addEventListener('click', this.handleCellClick.bind(this, r, c));
                
                const pieceElement = this.drawPiece(r, c);
                if (pieceElement) {
                    square.appendChild(pieceElement);
                }

                const dot = document.createElement('span');
                dot.className = `dot hidden w-4 h-4 rounded-full opacity-40 bg-black absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2`;
                square.appendChild(dot);

                chessBoardDOM.appendChild(square);
            }
        }
    }

    drawPiece(r, c) {
        const piece = this.board[r][c];
        if (piece != null) {
            const img = document.createElement('img');
            img.src = piece.img;
            
            return img;
        }
    }
    
    addPieces() {
        // Pawns
        for (let c = 0; c < 8; c++) {
            this.board[1][c] = new Pawn('black', [1, c]);
            this.board[6][c] = new Pawn('white', [6, c]);
        }
        
        // Rooks
        this.board[0][0] = new Rook('black', [0, 0]);
        this.board[0][7] = new Rook('black', [0, 7]);
        this.board[7][0] = new Rook('white', [7, 0]);
        this.board[7][7] = new Rook('white', [7, 7]);
    }

    handleCellClick(r, c) {
        const piece = this.board[r][c];

        console.log(chessBoardDOM.children[r * 8 + c]);
        console.log(`Square clicked: (${r}, ${c})`, piece);

        if (piece) {
            const possibleMoves = piece.getPossibleMoves([r, c]);
            console.log(`Possible moves for ${piece.type}:`, possibleMoves);

            const dots = document.getElementsByClassName('dot')
            console.log(dots)
            for (const dot of dots){
                dot.classList.add('hidden')
            }

            possibleMoves.forEach(move => {
                const [mr, mc] = move;
                const squareIndex = mr * 8 + mc;
                const square = chessBoardDOM.children[squareIndex];
                const dot = square.querySelector('.dot');
                if (dot) {
                    dot.classList.remove('hidden');
                }
            });
        }
    }
}

export const chessBoard = new ChessBoard();
console.log(chessBoard.board);
chessBoard.addPieces();
chessBoard.drawChessBoard();
