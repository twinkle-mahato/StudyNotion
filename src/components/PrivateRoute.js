import React from 'react'
import {Navigate} from 'react-router-dom';

const PrivateRoute = ({isLoggedIn,children}) => {
// If isLoggedIn is true → render Dashboard means showing the dashboard or children.
  if(isLoggedIn){
    return children; //children is dash board
  }
  else{
    return <Navigate to="/login"/>

  }
}

export default PrivateRoute