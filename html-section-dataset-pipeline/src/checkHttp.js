export function isNotHttp(source) {
        if (!source.startsWith("http")) {
            return true;
        } else {
            return false;
        }
   
}