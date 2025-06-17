"use client";

import Editor, {
    BtnBold,
    BtnItalic,
    BtnUnderline,
    BtnStrikeThrough,
    BtnNumberedList,
    BtnLink,
    BtnUndo,
    BtnRedo,
    BtnClearFormatting,
    Toolbar,
} from "react-simple-wysiwyg";

export default function CustomEditor({ value, onChange }) {
    return (
        <div className=" h-200px">
        <Editor value={value} onChange={onChange}   style={{ minHeight: "120px" }}  >
            <Toolbar>
                <BtnUndo />
                <BtnRedo />
                <BtnBold />
                <BtnItalic />
                <BtnUnderline />
                <BtnStrikeThrough />
                <BtnNumberedList />

                <BtnLink />

                <BtnClearFormatting />

            </Toolbar>
        </Editor>
        </div>
    );
}
