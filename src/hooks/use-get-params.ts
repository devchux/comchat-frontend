import { Params } from "next/dist/server/request/params"
import { useParams } from "next/navigation"

export const useGetParams = <T extends Params = Params>() => {
    const params = useParams<T>()
    return params || {}
}