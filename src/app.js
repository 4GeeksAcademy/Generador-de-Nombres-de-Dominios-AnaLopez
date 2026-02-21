import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  let pronoun = ['the', 'our'];
  let adj = ['great', 'big'];
  let noun = ['jogger', 'racoon'];
  let ext= ['.com', '.net', '.us','.io']

  for (let i = 0; i < pronoun.length; i++) {
    let pronounActual = pronoun[i]

    for (let j = 0; j < adj.length; j++) {
      let adjActual = adj[j]

      for (let k = 0; k < noun.length; k++) {
        let nounActual = noun[k]
         
         for (let l=0; l< ext.length; l++){
          let extActual= ext[l]
         

        let dominio = pronounActual + adjActual + nounActual + extActual
        console.log(dominio);
      }
      }
    
    }
  }
};
