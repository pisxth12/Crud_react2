function useState(init){
    return [
        init,
        function(state){
            init = state
            // return 
        }

    ]
}
const count = useState(19);
count[1](100)
console.log(count[0]);
