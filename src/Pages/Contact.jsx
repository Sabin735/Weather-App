export default function Contact(){

    return(

        <div style={{
            minHeight:"100vh",
            padding:"1px",
            background:"#252421"
        }}>

            <form style={{
                width:"350px",
                margin:"40px auto",
                padding:"25px",
                background:"#302e29",
                border:"1px solid #3f6b4f",
                borderRadius:"6px",
                boxShadow:"0 5px 15px rgba(0,0,0,.25)"
            }}>

                <div>
                <label htmlFor="name">Name</label>
                <input id="name" type="text" />
            </div>
            <div>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" />
            </div>
            <div>
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5"> </textarea>
            </div>
            <button>Send</button>

            </form>

        </div>

    );

}