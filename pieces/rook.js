import { chessBoard } from "../chess-board.js";

export class Rook {
    constructor(color, position) {
        this.color = color;
        this.type = 'rook';
        this.position = position;

        if (this.color === 'white') {
            this.img = './img/white_rook.webp';
        } else {
            this.img = './img/black_rook.webp';
        }
    }

    getPossibleMoves(position) {
        const moves = [];
        const direction = this.color === 'white' ? -1 : 1;
        
        const forwardMove = [position[0] + direction, position[1]];
        const attackMoves = [
            [position[0] + direction, position[1] - 1],
            [position[0] + direction, position[1] + 1]
        ];

        if (chessBoard[forwardMove] == null) {
            moves.push(forwardMove);
        }
        
        for (const attackMove of attackMoves) {
            const targetPiece = chessBoard[attackMove];

            if (targetPiece != null && targetPiece.color !== this.color) {
                moves.push(attackMove);
            }
        }

        return moves;
    }
}