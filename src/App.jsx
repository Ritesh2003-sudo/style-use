import './App.css';
import './style.css'
import React from 'react'
import style from './custom.module.css'
function App(){
    return(
        <div className="App">
            <h1 className="primary">Style type 1 in React js</h1>
            <h1 style={{color:"red",backgroundColor:"black"}} >style type 2  in React js</h1>
            <h1 className={style.success} >style type 3  in React js</h1>
        </div>
    );
}

export default App;