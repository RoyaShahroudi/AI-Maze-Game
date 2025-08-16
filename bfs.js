class Tile{
	constructor(attr) {
		this.attr = attr;
	}
}

const main = (input) => {
    console.log("Input: ");
    console.log(input);
    console.log("----------")

    // Get horizontal and vertical walls from input array
    const horizontalWalls = input.slice(0, 4);
    const verticalWalls = input.slice(4, 8);

	let tiles1 = [];
    let tiles2 = [];
	let subsetTiles1 = [];
	let subsetTiles2 = [];

    // Search terminates when two graphs intersect
	while (true) {
		bfs(horizontalWalls, verticalWalls, 1, 1, tiles1, subsetTiles1)
		if (checkIntersect(tiles1[tiles1.length - 1], tiles2)) {
            break;
		}

		bfs(horizontalWalls, verticalWalls, 5, 5, tiles2, subsetTiles2)
        if (checkIntersect(tiles2[tiles2.length - 1], tiles1)) {
            break;
		}
	}
}

const bfs = (horizontalWalls, verticalWalls, sRow, sCol, tiles, subsetTiles) => {
	subsetTiles.push(new Tile({row: sRow, col: sCol, parent: null, previousVisits: [[1, 1]]}));
    
    if(subsetTiles.length === 0) {
        console.log("There is no path from [1, 1] to [5, 5]!");
        return;
    }
	let tile = subsetTiles.shift();
   	tiles.push(tile);

    // Current tile coordinates
	const row = tile.attr.row;
	const col = tile.attr.col;

    // It will go on right if there is no wall on right of the tile
	if (col !== 5 && !verticalWalls[col - 1][row - 1]) {
        if(uniquenessCheck(tile.attr.previousVisits, row, col + 1)) {
            tile.attr.previousVisits.push([row, col + 1]);
            subsetTiles.push(new Tile({row: row, col: col + 1, parent: tile, previousVisits: tile.attr.previousVisits}));
        }
	}

    // It will go on top if there is no wall on top of the tile
	if (row !== 1 && !horizontalWalls[row - 2][col - 1]) {
        if(uniquenessCheck(tile.attr.previousVisits, row - 1, col)) {
            tile.attr.previousVisits.push([row - 1, col]);
            subsetTiles.push(new Tile({row: row - 1, col: col, parent: tile, previousVisits: tile.attr.previousVisits}));
        }
	}
    
    // It will go on left if there is no wall on left of the tile
	if (col !== 1 && !verticalWalls[col - 2][row - 1]) {
        if(uniquenessCheck(tile.attr.previousVisits, row, col - 1)) {
            tile.attr.previousVisits.push([row, col - 1]);
            subsetTiles.push(new Tile({row: row, col: col - 1, parent: tile, previousVisits: tile.attr.previousVisits}));
        }
	}

    // It will go on bottom if there is no wall on top of the tile
	if (row !== 5 && !horizontalWalls[row - 1][col - 1]) {
        if(uniquenessCheck(tile.attr.previousVisits, row + 1, col)) {
            tile.attr.previousVisits.push([row + 1, col]);
            subsetTiles.push(new Tile({row: row + 1, col: col, parent: tile, previousVisits: tile.attr.previousVisits}));
        }
	}
}

const uniquenessCheck = (previousVisits, row, col) => {
	for (let i = 0; i < previousVisits.length; i++ ) {
        // Tiles with the same coordinates as another tile will not be visited
		if (previousVisits[i][0] == row && previousVisits[i][1] == col ) {
			return false;
		}
	}
	return true;
}

// Check if two bfs reached the same tile or not
const checkIntersect = (tile, tiles) => {
	for (let i = 0; i < tiles.length; i++) {
		if (tile.attr.row == tiles[i].attr.row && tile.attr.col == tiles[i].attr.col) {
			logResult(getAncestersTiles(tile).reverse().concat(getAncestersTiles(tiles[i]).slice(1)))
			return true;
		}
	}
	return false;
}

const getAncestersTiles = (rootTile) => {
	let result = [];
	let tile = rootTile;
    while(tile.attr.parent) {
        result.push([tile.attr.row, tile.attr.col])
		tile = tile.attr.parent;
    }
	return result;
}

const logResult = (tiles) => {
    console.log("[1, 1]")
    if(tiles[0][0] !== 1 && tiles[0][1] !== 1) {
        tiles = tiles.reverse()
    }
    tiles.forEach(tile => {
		console.log("[" + tile[0] + ", " + tile[1] + "]")
	})
    console.log("[5, 5]")

    console.log("----------")
}

// --------------------- INPUTS ---------------------

// Case 1:
const input1 = [
	[ 0, 0, 1, 1, 0 ],
	[ 0, 0, 0, 1, 0 ],
	[ 0, 1, 0, 0, 0 ],
	[ 0, 1, 1, 0, 0 ],
	[ 1, 0, 1, 1, 0 ],
	[ 0, 1, 0, 0, 0 ],
	[ 0, 0, 0, 1, 1 ],
	[ 0, 1, 0, 1, 1 ]
]

// Case 2:
const input2 = [
	[ 0, 1, 0, 0, 0 ],
	[ 0, 1, 1, 0, 0 ],
	[ 1, 1, 0, 1, 0 ],
	[ 0, 1, 1, 0, 0 ],
	[ 0, 0, 0, 0, 0 ],
	[ 0, 1, 0, 0, 0 ],
	[ 1, 0, 1, 1, 0 ],
	[ 0, 1, 1, 1, 0 ]
]

main(input1);
main(input2);