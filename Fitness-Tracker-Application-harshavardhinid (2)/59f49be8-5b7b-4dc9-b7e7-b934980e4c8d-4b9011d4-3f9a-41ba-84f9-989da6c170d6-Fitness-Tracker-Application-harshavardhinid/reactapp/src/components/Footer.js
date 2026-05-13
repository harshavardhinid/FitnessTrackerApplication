import React from "react";
function Footer() {  
    return (    
    <footer className="bg-light text-center py-3 border-top mt-auto">      
    <p className="mb-0">        
    &copy; {new Date().getFullYear()} Fitness Tracker | Built with  using React & Bootstrap      
    </p>    
    </footer>  
    );
}
export default Footer;