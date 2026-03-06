import "dotenv/config";

const MONDAY_QUERY = `
    query{
  boards(ids:18397018176) {
    items_page{
      items{
        id
        name
        column_values{
          id
          text
        }
      }
    }
  }
}
`;

// Make Api Request
export const fetchFromMondayAPI = async () => {
    // Check if the token exists. if not, error.
    if (!process.env.MONDAY_TOKEN) {
        throw new Error("Missing MONDAY_TOKEN! Add it to your .env file."

        );
    }
    // Capturing the API's responsein a variable by making request
    const response = await fetch("https://api.monday.com/v2"{
        method: "POST", 
        headers: {
            "Content-Type": "application/json", 
            Authorization: process.env.MONDAY_TOKEN, 
        },
        body: JSON.stringify({
            query: MONDAY_QUERY 
        }),
    });
    // Turn the response into a JavaScript object
    const data = await response.json();
    return data;
}

fetchFromMondayAPI() 
.then((data) => {
    console.log("Yay! We got the data from Monday.com API!");

    // Show the full JSON
    console.log(JSON.stringify(data, null, 2)); 

})
.catch((err) => {
    console.error("Oh no! There was an error fetching data from Monday.com API!");
    console.error("Reason: ", err.message);

    process.exit(1);

});