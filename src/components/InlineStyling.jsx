//* import the style sheet
import '../css/style.css'

export default function InlineStyling (){

    //* Using inline css stylings.
    return (
        <div>
            <h3 style = {{ 
                color: 'blue',
                fontSize: '20px'
            }}>Css Inline stylings </h3>

            {/* Using style sheet to style */}
            <p className='paragraph'>Styling in React using style sheet</p>
        </div>
    )
}