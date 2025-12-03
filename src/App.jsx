import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { NavBar } from "./components/Navbar";
import { SearchBar } from "./components/SearchBar";
import { FilterBar } from "./components/FilterBar";
import { MenuCard } from "./components/MenuCard";
import { menuData } from "./data";

function App() {
  const [searchText, setSearchText] = useState("");
  const [filterType, setFilterType] = useState("الكل");

  const filteredMenu = menuData.filter((item) => {
    const matchesSearch =
      item.name.includes(searchText) || item.description.includes(searchText);
    const matchesFilter = filterType === "الكل" || item.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <NavBar />
      <Container className="py-4">
        <Row className="search-filter-container">
          <Col>
            <SearchBar searchText={searchText} setSearchText={setSearchText} />
            <FilterBar filterType={filterType} setFilterType={setFilterType} />
          </Col>
        </Row>

        <Row>
          {filteredMenu.length ? (
            filteredMenu.map((menu) => (
              <Col sm={12} md={6} lg={4} key={menu.id}>
                <MenuCard menu={menu} />
              </Col>
            ))
          ) : (
            <Col>
              <p className="no-data">لا يوجد وجبات مطابقة</p>
            </Col>
          )}
        </Row>
      </Container>
    </>
  );
}

export default App;
