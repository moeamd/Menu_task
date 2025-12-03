import React from "react";
import { ButtonGroup, Button } from "react-bootstrap";

export const FilterBar = ({ filterType, setFilterType }) => {
  const types = ["الكل", "فطار", "غدا", "عشا"];
  return (
    <ButtonGroup className="mb-3">
      {types.map((type, idx) => (
        <Button
          key={idx}
          variant={filterType === type ? "primary" : "outline-primary"}
          onClick={() => setFilterType(type)}
        >
          {type}
        </Button>
      ))}
    </ButtonGroup>
  );
};
