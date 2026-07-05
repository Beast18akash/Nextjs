declare module "jsonwebtoken" {
  interface JwtPayload {
    [key: string]: any;
    iat?: number;
    exp?: number;
  }

  function sign(payload: string | object | Buffer, secretOrPrivateKey: string, options?: any): string;
  function verify(token: string, secretOrPrivateKey: string): JwtPayload | string;

  export { sign, verify };
  export default { sign, verify };
}
