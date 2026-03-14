import React from "react";

function Header() {
    return (
        <header>
            <button>
                Monsters
            </button>
            <button>
                Locations
            </button>
            <button>
                Weapons
            </button>
        </header>
    );
};

const styles = {
    header: {
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#1e293b",
        padding: "15px 30px",
        color: "white",
        boxSizing: "border-box" as const,
    },
    logo: {
        margin: 0,
    },
    menu: {
        display: "flex",
        listStyle: "none",
        gap: "25px",
        margin: 0,
        padding: 0,
    },
    item: {
        cursor: "pointer",
    },
};

export default Header;