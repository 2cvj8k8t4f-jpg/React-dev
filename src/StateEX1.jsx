import React from 'react'
import Users from './Users';
import { useState } from 'react';

function StateEX1() {
const [Student,SetStudent] =useState([
{Name: "Amritdeep",Age: 21,Class: "B Tech"},
{Name: "Pardeep",Age: 25,Class: "B Tech"},
{Name: "Amandeep",Age: 26,Class: "B Tech"},
{Name: "Amritdeep",Age: 21,Class: "B Tech"}

]);

  return (
    <>
        <Users student={Student}/>
    </>
  )
}
export default StateEX1