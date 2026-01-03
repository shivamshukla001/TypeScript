
function uniqueDataTypes<Type>(item:Type,defaulyValue:Type):[Type,Type]{
    return [item,defaulyValue];
}
const res = uniqueDataTypes<number>(100,1);
console.log(res);
