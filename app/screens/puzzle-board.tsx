import React, { useState } from "react";
import {
    Alert,
    Dimensions,
    Image,
    ImageSourcePropType,
    TouchableOpacity,
    View,
} from "react-native";

interface PuzzleBoardProps {
  image: ImageSourcePropType;
  gridSize?: number;  // 3x3, 4x4, etc.
  boardSize?: number; // total board width/height in px
}

const PuzzleBoard: React.FC<PuzzleBoardProps> = ({
  image,
  gridSize = 3,
  boardSize,
}) => {
  const screenWidth = Math.min(Dimensions.get("window").width, 450);
  const board = boardSize ?? screenWidth * 0.92;
  const tileSize = board / gridSize;

  const [tiles, setTiles] = useState<number[]>(() => generateShuffled(gridSize));

  const handlePress = (index: number) => {
    const blankIndex = tiles.indexOf(0);
    if (canMove(index, blankIndex, gridSize)) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[blankIndex]] = [newTiles[blankIndex], newTiles[index]];
      setTiles(newTiles);
      if (isCompleted(newTiles)) {
        setTimeout(() => Alert.alert("✅ Completed!", "You solved the puzzle!"), 100);
      }
    }
  };

  return (
    <View
      className="items-center justify-center bg-gray-200 rounded-2xl"
      style={{ width: board, height: board }}
    >
      {tiles.map((tileValue, index) => {
        const col = index % gridSize;
        const row = Math.floor(index / gridSize);

        if (tileValue === 0) {
          return (
            <View
              key={`blank-${index}`}
              style={{
                position: "absolute",
                width: tileSize,
                height: tileSize,
                left: col * tileSize,
                top: row * tileSize,
              }}
            />
          );
        }

        const correctCol = tileValue % gridSize;
        const correctRow = Math.floor(tileValue / gridSize);

        return (
          <TouchableOpacity
            key={tileValue}
            onPress={() => handlePress(index)}
            activeOpacity={0.8}
            style={{
              position: "absolute",
              width: tileSize,
              height: tileSize,
              left: col * tileSize,
              top: row * tileSize,
              overflow: "hidden",
              borderWidth: 0.5,
              borderColor: "#ccc",
            }}
          >
            <Image
              source={image}
              style={{
                width: tileSize * gridSize,
                height: tileSize * gridSize,
                transform: [
                  { translateX: -correctCol * tileSize },
                  { translateY: -correctRow * tileSize },
                ],
              }}
              resizeMode="cover"
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

/* --- Utility functions --- */
function makeOrderedArray(n: number) {
  return Array.from({ length: n }, (_, i) => i);
}

function shuffleArray(array: number[]): number[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function countInversions(arr: number[]) {
  const a = arr.filter((x) => x !== 0);
  let inv = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j < a.length; j++) {
      if (a[i] > a[j]) inv++;
    }
  }
  return inv;
}

function isSolvable(flatArray: number[], size: number): boolean {
  const inversions = countInversions(flatArray);
  if (size % 2 === 1) {
    return inversions % 2 === 0;
  } else {
    const blankIndex = flatArray.indexOf(0);
    const blankRowFromBottom = size - Math.floor(blankIndex / size);
    if (blankRowFromBottom % 2 === 0) {
      return inversions % 2 === 1;
    } else {
      return inversions % 2 === 0;
    }
  }
}

function generateShuffled(size: number): number[] {
  const length = size * size;
  let arr: number[];
  do {
    arr = shuffleArray(makeOrderedArray(length));
  } while (!isSolvable(arr, size) || isCompleted(arr));
  return arr;
}

function canMove(tileIndex: number, blankIndex: number, size: number): boolean {
  const tx = tileIndex % size;
  const ty = Math.floor(tileIndex / size);
  const bx = blankIndex % size;
  const by = Math.floor(blankIndex / size);
  return Math.abs(tx - bx) + Math.abs(ty - by) === 1;
}

function isCompleted(flatArray: number[]): boolean {
  return flatArray.every((v, i) => v === i);
}

export default PuzzleBoard;
