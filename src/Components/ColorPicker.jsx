import { useState } from "react";



function ColorPicker() {

    const[backgroundColor,setBackgroundColor] = useState('grey');
    const colors = ['red','green','blue','yellow','purple','orange'];

    const handleColorChange = (color) => {
        setBackgroundColor(color);
    };
    return (
        <div className="ColorPicker" style={{backgroundColor}}>
            <h1>Color Picker </h1>
            <div className="color-palet">
                {colors.map((color,index)=>(
                    <div key='index' className='color-box' style={{backgroundColor: color}} onClick={()=> handleColorChange(color)}></div>
                ))}
            </div>
            <div className='custom-color-picker'>
                <input type="color" value={backgroundColor} onChange={(e)=>handleColorChange(e.target.value)} />
            </div>
        </div>
    )
}

export default ColorPicker;