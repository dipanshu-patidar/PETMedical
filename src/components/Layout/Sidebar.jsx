import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [openMenuIndex, setOpenMenuIndex] = useState(null);

  const [activeMenuIndex, setActiveMenuIndex] = useState(null);
  const [activeSubmenuPath, setActiveSubmenuPath] = useState(null);
  const navigate = useNavigate();

  const toggleMenu = (index) => {
    setOpenMenuIndex(openMenuIndex === index ? null : index);
  };

  const handlesubmenuclick = (menuindex, path) => {
    setActiveMenuIndex(menuindex);
    setActiveSubmenuPath(path);
    setOpenMenuIndex(null); // Close the submenu
    navigate(path);
  };

  return (
    <>
      <div className={`sidebar ${isOpen ? "expanded" : "collapsed"}`}>
        {/* Sidebar toggle icon */}
        <div className="sidebar-toggle" onClick={toggleSidebar}></div>

        <ul className="menu">
          {/* dashbord */}
          <li
            className={`menu-item ${activeMenuIndex === 0 ? "active" : ""}`}
            onClick={() => handlesubmenuclick(0, "/dashboard")}
          >
            <div className="menu-link">
              <i className="nav-icon fas fa-home menu-icon" />
              {isOpen && <span className="menu-text ">Dashboard</span>}
            </div>
          </li>
          {/* dashbord end */}

          {/* Patient Management */}
          <li
            className={`menu-item ${openMenuIndex === 1 ? "open" : ""} ${
              activeMenuIndex === 1 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(1, "/patientmanagement")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-user menu-icon" />
              {isOpen && <span className="menu-text">Patient Management </span>}
             
            </div>
          </li>
      

          {/*  diagnosismanagement */}
          <li
            className={`menu-item ${openMenuIndex === 2 ? "open" : ""} ${
              activeMenuIndex === 2 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(2, "/diagnosismanagement")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-snowflake menu-icon" />
              {isOpen && (
                <span className="menu-text">Diagnosis Management </span>
              )}

            </div>
          </li>
         

          {/* Appointment */}
          <li
            className={`menu-item ${openMenuIndex === 3 ? "open" : ""} ${
              activeMenuIndex === 3 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(3, "/appointment")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-calendar-days menu-icon" />
              {isOpen && <span className="menu-text"> Appointment </span>}
             
            </div>
          </li>
        
          {/*  sergery management */}
          <li
            className={`menu-item ${openMenuIndex === 4 ? "open" : ""} ${
              activeMenuIndex === 4 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(4, "/surgerymanagement")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-scissors menu-icon" />
              {isOpen && (
                <span className="menu-text"> Surgery Management </span>
              )}
             
            </div>
          </li>
        

          {/*  doctermanagement */}
          <li
            className={`menu-item ${openMenuIndex === 5 ? "open" : ""} ${
              activeMenuIndex === 5 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(5, "/doctormanagement")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-user-doctor menu-icon" />
              {isOpen && (
                <span className="menu-text"> Doctor's Management </span>
              )}
              
            </div>
          </li>
          

          {/*  laboratorymanagement */}
          <li
            className={`menu-item ${openMenuIndex === 6 ? "open" : ""} ${
              activeMenuIndex === 6 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(6, "/laboratorymanagement")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-microscope menu-icon" />
              {isOpen && (
                <span className="menu-text">Laboratory Management </span>
              )}
          
            </div>
          </li>
      

          {/*  inventorymanagement */}
          <li
            className={`menu-item ${openMenuIndex === 7 ? "open" : ""} ${
              activeMenuIndex === 7 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(7, "/inventorymanagement")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-house-medical menu-icon" />
              {isOpen && (
                <span className="menu-text">Inventory Management </span>
              )}
             
            </div>
          </li>
     


          {/*  reportinganalytics */}
          <li
            className={`menu-item ${openMenuIndex === 8 ? "open" : ""} ${
              activeMenuIndex === 8 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(8, "/reportinganalytics")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-file-medical menu-icon" />
              {isOpen && (
                <span className="menu-text">Reporting Analytics </span>
              )}
            </div>
          </li>
    

          {/*  Telicommunication */}
          <li
            className={`menu-item ${openMenuIndex === 9 ? "open" : ""} ${
              activeMenuIndex === 9 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(9, "/telecommunication")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-hospital menu-icon" />
              {isOpen && <span className="menu-text">Communication </span>}
            </div>
          </li>
    

          {/*  dischargesummary */}
          {/* <li
            className={`menu-item ${openMenuIndex === 10 ? "open" : ""} ${
              activeMenuIndex === 10 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(10, "/dischargesummary")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-notes-medical menu-icon" />
              {isOpen && <span className="menu-text">Discharge Summary </span>}
             
            </div>
          </li> */}






          {/*  billingpayment */}
          <li
            className={`menu-item ${openMenuIndex === 11 ? "open" : ""} ${
              activeMenuIndex === 11 ? "active" : ""
            }`}
            onClick={() => handlesubmenuclick(11, "/billingpayment")}
          >
            <div className="menu-link menu-i">
              <i className="nav-icon fa-solid fa-file-lines menu-icon" />
              {isOpen && <span className="menu-text">Billing & payment </span>}
            
            </div>
          </li>
          {/*  billingpayment */}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
