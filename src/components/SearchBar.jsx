
import React from "react";
import { InputGroup, FormControl, Button } from "react-bootstrap";

export const SearchBar = ({ searchText, setSearchText }) => (
  <InputGroup className="mb-3">
    <FormControl
      placeholder="ابحث عن الوجبة..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
    />
    <Button variant="primary">بحث</Button>
  </InputGroup>
);
