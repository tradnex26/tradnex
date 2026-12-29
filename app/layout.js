export const metadata = {
  title: "TRADNEX | Work finds its way",
  description: "Scotland's trades marketplace. Find trusted tradespeople or discover your next job."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
