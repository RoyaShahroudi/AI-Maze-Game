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

	let firstTile = new Tile({row: 1, col: 1, weight: 0, parent: null, previousVisits: [[1, 1, 0]]});
    let tiles = [];
    // Push the [1, 1] tile as the first tile to the array to visit and check it
	tiles.push(firstTile);
	ucs(horizontalWalls, verticalWalls, firstTile, tiles)
}

const ucs = (horizontalWalls, verticalWalls, tile, tiles) => {
    // If we have checked all tiles and have not found [5, 5], then there is no path to the goal!
    if(tiles.length === 0) {
        console.log("There is no path from [1, 1] to [5, 5]!");
        return;
    }

    // If the first tile in the array tiles is [5, 5] so we have found the path!
    if (tiles[0].attr.row == 5 && tiles[0].attr.col == 5) {
        console.log("Optimum path from [1, 1] to [5, 5] in UCS algorithm:");
        // showPath(tiles);
        let resultTiles = [];
        let tile = tiles[0];
    
        // Find the path by going back to an ancestors
        while(tile) {
            resultTiles.unshift(tile)
            tile = tile.attr.parent;
        }
    
        let totalWeight = 0;
        // Calculate the total weight by finding the difference between coordinates of each tile of the final path
        for (let i = 0; i < resultTiles.length - 1; i++) {
            // If the row or the column number of the next tile is smaller than the current tile, the difference will be negative. So we use Math.abs() function to returns the absolute value
            totalWeight = totalWeight + Math.abs((resultTiles[i + 1].attr.row - resultTiles[i].attr.row)) * 3
            totalWeight = totalWeight + Math.abs((resultTiles[i + 1].attr.col - resultTiles[i].attr.col))
        }
    
        resultTiles.forEach(tile => {
            console.log("[" + tile.attr.row + ", " + tile.attr.col + "]")
        })
        console.log("----------")
        console.log(totalWeight)
        console.log("----------")
        return resultTiles.map(tile => {
            return([tile.attr.row, tile.attr.col])
        })
		return;
    }

	// Parent weight will use to calculate current tile total weight
	let parentWeight = 0;
	if (tile.attr.parent) {
		parentWeight = tile.attr.parent.attr.weight;
	}
    
    // Current tile coordinates
	const row = tile.attr.row;
	const col = tile.attr.col;


    // It will go on right if there is no wall on right of the tile
	if (col !== 5 && !verticalWalls[col - 1][row - 1]) {
        if(uniquenessCheck(tile.attr.previousVisits, row, col + 1)) {
            tile.attr.previousVisits.push([row, col + 1, parentWeight + 1]);
            tiles.push(new Tile({row: row, col: col + 1, weight: parentWeight + 1, parent: tile, previousVisits: tile.attr.previousVisits}))
        }
	}

    // It will go on top if there is no wall on top of the tile
	if (row !== 1 && !horizontalWalls[row - 2][col - 1]) {
        if(uniquenessCheck(tile.attr.previousVisits, row - 1, col)) {
            tile.attr.previousVisits.push([row - 1, col, parentWeight + 3]);
            tiles.push(new Tile({row: row - 1, col: col, weight: parentWeight + 3, parent: tile, previousVisits: tile.attr.previousVisits}))
        }
	}

    // It will go on left if there is no wall on left of the tile
	if (col !== 1 && !verticalWalls[col - 2][row - 1] ) {
        if(uniquenessCheck(tile.attr.previousVisits, row, col - 1)) {
            tile.attr.previousVisits.push([row, col - 1, parentWeight + 1]);
            tiles.push(new Tile({row: row, col: col - 1, weight: parentWeight + 1, parent: tile, previousVisits: tile.attr.previousVisits}))
        }
	}

    // It will go on bottom if there is no wall on top of the tile
	if (row !== 5 && !horizontalWalls[row - 1][col - 1]) {
        if(uniquenessCheck(tile.attr.previousVisits, row + 1, col)) {
            tile.attr.previousVisits.push([row + 1, col, parentWeight + 3]);
            tiles.push(new Tile({row: row + 1, col: col, weight: parentWeight + 3, parent: tile, previousVisits: tile.attr.previousVisits}))
        }
	}

	//new tiles are added to nodes array and the frist one of array is removed because it was visited
    tiles.shift();

	// In the array, the tile with the lowest total weight should be placed first
	tiles.sort((tile1, tile2) => tile1.attr.weight - tile2.attr.weight);

	// Since the first tile in the array has the lowest total weight, it should be expanded
    let lowestWeightTile = tiles[0];
	ucs(horizontalWalls, verticalWalls, lowestWeightTile, tiles);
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