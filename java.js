 const parties = [
      { name: "Party A", votes: 0 },
      { name: "Party B", votes: 0 },
      { name: "Party C", votes: 0 },
      { name: "Party D", votes: 0 },
      { name: "Party E", votes: 0 }
    ];
     const buttonContainer = document.getElementById("buttonContainer");
    const resultsList = document.getElementById("resultsList");
    const historyList = document.getElementById("historyList");
    const resetBtn = document.getElementById("resetBtn");

 function createButtons(){

      buttonContainer.innerHTML = "";

      parties.forEach((party) => {

        const btn = document.createElement("button");

        btn.innerText = party.name;

        btn.addEventListener("click", () => {
          voteParty(party.name);
        });

        buttonContainer.appendChild(btn);

      });

    }
     function voteParty(partyName){

    

        
      for(let i = 0; i < parties.length; i++){

    


        if(parties[i].name === partyName){

          parties[i].votes++;

    


          const historyItem = document.createElement("li");

          historyItem.classList.add("history-item");

          historyItem.innerText = `Vote → ${parties[i].name}`;

          historyList.prepend(historyItem);

          break;

        }

      }



      renderResults();

    }



    function renderResults(){

      resultsList.innerHTML = "";





      let totalVotes = 0;

      parties.forEach((party) => {
        totalVotes += party.votes;
      });

    


      const sortedParties = [...parties].sort((a, b) => {
        return b.votes - a.votes;
      });




      sortedParties.forEach((party, index) => {

        const li = document.createElement("li");



        let percentage = 0;

        if(totalVotes > 0){

          percentage = (
            (party.votes / totalVotes) * 100
          ).toFixed(1);

        }



        li.innerHTML = `
          <strong>${index + 1}. ${party.name}</strong>
          <br>
          Votes: ${party.votes}
          <br>
          Percentage: ${percentage}%
        `;

        if(index === 0 && party.votes > 0){

          li.classList.add("leader");

        }

        resultsList.appendChild(li);

      });

    }

    resetBtn.addEventListener("click", () => {

      parties.forEach((party) => {
        party.votes = 0;
      });
      historyList.innerHTML = "";

      renderResults();

    });

    createButtons();
    renderResults();
