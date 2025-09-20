import { useEffect, useState } from "react";
import EthereumProvider from "@walletconnect/ethereum-provider";
import { ethers } from "ethers";
import { updateAccount } from "../api/user-api";
import Swal from "sweetalert2";
import { useSelector } from "react-redux";

const ConnectWallet = () => {
    const [account, setAccount] = useState(null);
    const [provider, setProvider] = useState(null);
    const userInfo = useSelector((state) => state.userInfo.userInfo?.user?.walletAddress);
    console.log(import.meta.env.VITE_PROJECT_ID, "VITE_INFURA_ID");
    const connectWallet = async () => {
        try {
            const wcProvider = await EthereumProvider.init({
                projectId: import.meta.env.VITE_PROJECT_ID,
                chains: [56],
                rpcMap: {
                    56: "https://bsc-dataseed.binance.org",
                },
                showQrModal: true,
            });
            await wcProvider.enable();
            const ethersProvider = new ethers.BrowserProvider(wcProvider);
            const signer = await ethersProvider.getSigner();
            const userAddress = await signer.getAddress();

            setAccount(userAddress);
            setProvider(wcProvider);

            wcProvider.on("disconnect", () => {
                setAccount(null);
                setProvider(null);
            });
        } catch (err) {
            console.error("Connection failed:", err);
        }
    };

    const disconnectWallet = async () => {
        try {
            const res = await updateAccount(null);
            console.log(res);

            if (res?.success) {
                Swal.fire({
                    title: '🔌 Wallet Disconnected',
                    text: res?.message || 'Wallet address removed.',
                    icon: 'success',
                    background: '#0f172a',
                    color: '#fcd34d',
                });
            } else {
                Swal.fire({
                    title: '❌ Disconnect Failed',
                    text: res?.message || 'Could not update wallet info.',
                    icon: 'error',
                    background: '#0f172a',
                    color: '#f87171',
                });
            }

            // ✅ Try all known cleanup methods
            if (provider?.disconnectSession) {
                await provider.disconnectSession();
            } else if (provider?.disconnect) {
                await provider.disconnect();
            }

            localStorage.removeItem("walletconnect");

            setAccount(null);
            setProvider(null);

            window.location.reload();
        } catch (err) {
            console.error("Disconnect error:", err);
            Swal.fire({
                title: '🚫 Error',
                text: err.response?.data?.message || err.message || 'Server error',
                icon: 'error',
                background: '#0f172a',
                color: '#f87171',
            });
        }
    };


    const handleSetAccount = async (walletAddress) => {
        try {
            const res = await updateAccount(walletAddress);

            if (res?.success) {
                Swal.fire({
                    title: '✅ Account Connected!',
                    text: res?.message || 'Account info has been saved.',
                    icon: 'success',
                    background: '#0f172a',
                    color: '#22d3ee',
                });
                window.location.reload();
            } else {
                Swal.fire({
                    title: '⚠️ Connection Failed',
                    text: res.message || 'Something went wrong.',
                    icon: 'error',
                    background: '#0f172a',
                    color: '#f87171',
                });
            }
        } catch (err) {
            console.log(err);
            Swal.fire({
                title: '🚫 Error',
                text: err.response?.data?.message || err.message || 'Server error',
                icon: 'error',
                background: '#0f172a',
                color: '#f87171',
            });
        }
    };

    useEffect(() => {
        const fetchAccount = async () => {
            if (account) {
                await handleSetAccount(account);
            }
        };
        fetchAccount();
    }, [account]);

    return (
        <div className="flex flex-col items-center justify-center p-8">
            {!userInfo ? (
                <button
                    onClick={connectWallet}
                    className="bg-[#14C9C0] text-white px-12 py-6 text-[1.7rem] rounded hover:bg-[#2f9e98]"
                >
                    Connect BSC Wallet
                </button>
            ) : (
                <>
                    <p className="text-green-600 mt-4 px-12 py-6 md:text-[2rem] text-[1rem]">
                        ✅ Connected: {userInfo.slice(0, 6)}...{userInfo.slice(-4)}
                    </p>
                    <button
                        onClick={disconnectWallet}
                        className="mt-4 bg-red-500 text-white px-12 py-6 text-[2rem] rounded hover:bg-red-600"
                    >
                        Disconnect
                    </button>
                </>
            )}
        </div>
    );
};

export default ConnectWallet;
