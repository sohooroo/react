import React, { useState } from 'react'
import { MyContext } from './MyContext'

export const MyProvider = ({Children}) => {

    const [value, setValue]=useState("Hello Context")

    return (
        <MyContext.Provider value={{value, setValue}}>
            {Children}
        </MyContext.Provider>
    )
}
