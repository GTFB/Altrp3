import { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Customizer from "App/Models/Customizer";

/**
 * Convert empty string to `null` value
 */
export default  class DispatchCustomizerEvent {
  public async handle (
    httpContext: HttpContextContract,
    next: () => Promise<void>,
  ) {

    /**
     * Call Customizer event
     */
    Customizer.callCustomEvents('altrp_request', {
      httpContext
    }).catch(e=>{
      console.error(e)
    })

    await next()

    /**
     * Call Customizer after event
     */
    Customizer.callCustomEvents(`altrp_after_request_${httpContext.request.url()}`, {
      httpContext
    }).catch(e=>{
      console.error(e)
    })

  }
}

