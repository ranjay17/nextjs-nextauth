import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: "Ov23limGR1JFlQK9mbVo",
      clientSecret: "00aa0d933a9323553b8389686d61ac54fb5c4b0d",
    }),
  ],
});

export {handler as GET, handler as POST}