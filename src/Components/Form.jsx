import { useState } from "react";

function Form() {

    const [formData,setFormData] = useState({
        text: '',
        checkbox: false,
        radio: '',
        select: ''
    });

    const handelChange = (e) => {
        const {name, value, type, checked} = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        })
    };

    return(
        <div className="form-container">
            <h1>Form</h1>
            {/* //text */}
            <div className="form-field">
                <label>Text Input :</label>
                <input type="text" name="text" value={formData.text} 
                  onChange={handelChange}
                 />
            </div>

            {/* chec */}
            <div className="form-field">
                <label>
                    <input type="checkbox" name="checkbox"
                    checked={formData.checkbox} 
                    onChange={handelChange}></input>
                Checkbox
                </label>
            </div>

            {/* option */}
            <div className="form-field">
                <label>Radio:</label>
                <label>
                    <input type="radio"
                     name="radio" 
                     value="option1"
                     onChange={handelChange}/>
                    Option 1   
                </label>
                <label>     
                    <input type="radio"
                     name="radio" 
                     value="option2"
                     onChange={handelChange}/>
                     Option 2
                </label>
            </div>

            {/* dropdown  */}
            <div className="form-field">
                <label>Select:</label>
                <select name="select" value={formData.select} onChange={handelChange}>
                    <option value="">--Please choose an option--</option>
                    <option value="option1">Option 1</option>
                    <option value="option2">Option 2</option>
                    <option value="option3">Option 3</option>
                </select>
            </div>
                
            <div className="form-info">
                <div id="header">
                    <h3>Form Data</h3>
                </div>
                <div id="content">
                    <p><strong>Text</strong>: {formData.text }</p>
                    <p><strong>Checkbox:</strong> {formData.checkbox ? 'Checked' : 'Unchecked'}</p>
                    <p><strong>Radio:</strong> {formData.radio}</p>
                    <p><strong>Select:</strong> {formData.select }</p>
                </div>
                
            </div>
        </div>
    );
}

export default Form;