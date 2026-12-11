const config = {
  outputFileTracingIncludes: {'/workbook': ['./index.html']},
  async redirects(){return [{source:'/index.html',destination:'/workbook',permanent:false}]},
  async headers(){return [{source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'DENY'}]}]}
};export default config;