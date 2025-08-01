import { useState, useEffect } from "react";
import "./App.css";
import Wallet from "./artifacts/contracts/Wallet.sol/Wallet.json";
import { ethers } from "ethers";

let WalletAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

function App() {
  const [balance, setBalance] = useState(0);
  const [amountSend, setAmountSend] = useState();
  const [amountWithdraw, setAmountWithdraw] = useState();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function getBalance() {
    if (typeof window.ethereum !== "undefined") {
      try {
        // Demande la connexion au compte MetaMask
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = new ethers.Contract(WalletAddress, Wallet.abi, signer);

        let overrides = {
          from: accounts[0],
        };
        // Appel de la fonction du contrat
        const data = await contract.getBalance(overrides);
        setError("");

        // Conversion de la valeur en ether
        setBalance(ethers.formatEther(data));
        setError("");
      } catch (err) {
        console.error("Error:", err);
        setError("Une erreur est survenue: ");
      }
    } else {
      setError("Veuillez installer MetaMask!");
    }
  }

  function changeAmountSend(e) {
    setAmountSend(e.target.value);
  }

  async function transfer() {
    setSuccess("");
    setError("");

    if (!amountSend) {
      return;
    }
    if (typeof window.ethereum != "undefined") {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      try {
        const tx = {
          from: accounts[0],
          to: WalletAddress,
          value: ethers.parseEther(amountSend),
        };
        const transaction = await signer.sendTransaction(tx);
        await transaction.wait();
        setAmountSend("");
        getBalance();
        setSuccess("votre argent a bien été trasféré sur le portefeuille !");
      } catch (err) {
        console.error("Error:", err);
        setError("Une erreur est survenue: ");
      }
    }
  }

  function changewithdraw(e) {
    setAmountWithdraw(e.target.value);
  }

  async function Retirer() {
    setSuccess("");
    setError("");
    if (!amountWithdraw) {
      return;
    }
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(WalletAddress, Wallet.abi, signer);

    try {
      const transaction = await contract.withdrawMoney(
        accounts[0],
        ethers.parseEther(amountWithdraw)
      );
      await transaction.wait();
      setAmountWithdraw("");
      getBalance();
      setSuccess("votre argent a bien été retirer du portefeuille !");
    } catch (err) {
      setError("Une erreur est survenue: ");
    }
  }

  useEffect(() => {
    setError("");
    setSuccess("");
    getBalance();
  }, []);

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <div className="logo">
            <i class="fa-brands fa-ethereum child"></i>
          </div>
          {error && <p className="error"> {error}</p>}
          {success && <p className="success">{success} </p>}
          <h2 className="balance">{balance} <span>ETH</span></h2>
         
        </div>

        <div className="wallet__flex">
          <div className="wallteG">
            <h2>Envoyer de l'ether</h2>
            <input
              type="text"
              placeholder=" Montant en ETH"
              onChange={changeAmountSend}
            ></input>
            <button onClick={transfer}>Envoyer</button>
          </div>
          <div className="walletD">
            <h2> Retirer de l'ether</h2>
            <input
              type="text"
              placeholder="Montant en ETH"
              onChange={changewithdraw}
            ></input>
            <button onClick={Retirer}>Retirer</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
