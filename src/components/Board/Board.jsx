import React from "react";
import { COLUMNS } from "../../utils/constants";
import Column from "../Column/Column";
import "./Board.css";

export default function Board() {
  return (
    <div className="board">
      {COLUMNS.map((col) => (
        <Column key={col.id} column={col} />
      ))}
    </div>
  );
}
