import { OptionSelectWithData, PageProps, Permohonan, User } from "@/types";
import BlankLayout from "@/Layouts/BlankLayout";
import { useAuth } from "@/Contexts/AuthContext";
import AdminLayout from "@/Layouts/AdminLayout";
import { title } from "process";
import { useEffect, useState } from "react";
import { getDatabase, ref, set, onValue } from "firebase/database";
import Input from "@/Components/Shared/Input";

const Test = ({ auth, data }: PageProps<{ data: any }>) => {
    const [pageName, setPageName] = useState("");
    const [refresh, setRefresh] = useState(false);
    type Fbuser = {
        userId: number;
        pageName: string;
        refresh: boolean;
    };
    const writeUserData = (fbuser: Fbuser) => {
        const db = getDatabase();
        set(ref(db, "users/" + fbuser.pageName), {
            UserId: fbuser.userId,
            pageName: fbuser.pageName,
            refresh: fbuser.refresh,
        });
    };

    useEffect(() => {
        const db = getDatabase();
        const userRef = ref(db, "users/" + "kasbon");
        onValue(userRef, (snapshot) => {
            const data = snapshot.val();
            setRefresh(data.refresh === true ? false : true);
        });
    }, []);

    return (
        <AdminLayout>
            <div className="w-full lg:w-4/12 h-auto ">
                <div className="relative w-full xl:w-8/12 mb-12 xl:mb-0">
                    <ul>
                        <li>
                            <Input
                                label="Pagename"
                                name="pageName"
                                value={pageName}
                                onChange={(e) => setPageName(e.target.value)}
                            />
                        </li>
                        <li>
                            <button
                                onClick={() => {
                                    writeUserData({
                                        userId: auth.user.id,
                                        pageName: pageName,
                                        refresh: refresh,
                                    });
                                }}
                            >
                                Write
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Test;
