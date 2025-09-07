import React from "react";

class FAQ extends React.Component{
    render(){
        return(
            <main id="maincontent">
            <h1>FAQ</h1>
            <section id="info">
                <section id="VanligaFrågor">
                    <h2>Vanliga frågor</h2>

                    <div className="faq">
                        <p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque a tellus ut rutrum. 
                        	Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque a metus quis ligula.
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque a tellus ut rutrum. 
                        	Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque a metus quis ligula.
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque a tellus ut rutrum. 
                        	Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque a metus quis ligula.
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque a tellus ut rutrum. 
						</p>
                    </div>
                </section>

                <section id="Kontaktformulär">
                    <h2>Kontaktformulär</h2>

                    <form action="mailto:kennelbearcroft@gmail.com" method="post" encType="text/plain">
                        <label htmlFor="fname">Förnamn:*</label><br />
                        <input 
                            type="text" 
                            id="fname" 
                            name="fname" 
                            defaultValue=""
                            placeholder="Namn" 
                            required 
                        /><br />

                        <label htmlFor="lname">Efternamn:*</label><br />
                        <input 
                            type="text" 
                            id="lname" 
                            name="lname" 
                            defaultValue=""
                            placeholder="Efternamn" 
                            required 
                        /><br />

                        <label htmlFor="email">Skriv in din e-post:*</label><br />
                        <input 
                            type="email" 
                            id="email" 
                            name="email"
                            placeholder="namn.efternamn@gmail.com" 
                            required 
                        /><br />

                        <label htmlFor="phone">Skriv ditt mobilnummer:*</label><br />
                        <input 
                            type="tel" 
                            id="phone" 
                            name="phone" 
                            pattern="[0-9]{3}[0-9]{7}"
                            placeholder="070xxxxxxx" 
                            required 
                        /><br />

                        <label htmlFor="message">Meddelande:*</label><br />
                        <textarea 
                            id="message" 
                            name="message" 
                            rows="10" 
                            cols="30" 
                            required
                        ></textarea><br />

                        <input type="submit" value="Skicka" />
                        <input type="reset" value="Rensa" />
                    </form>
                </section>
            </section>  
            </main>
        );
    }
}

export default FAQ;